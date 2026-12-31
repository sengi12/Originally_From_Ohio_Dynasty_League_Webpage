import { getLeagueData } from "./leagueData"
import { leagueID } from '$lib/utils/leagueInfo';
import { getNflState } from "./nflState"
import { waitForAll } from './multiPromise';
import { getRosterIDFromManagerIDAndYear } from '$lib/utils/helperFunctions/universalFunctions';
import { getLeagueTeamManagers } from "./leagueTeamManagers";
import { getBrackets } from "./leagueBrackets";

/**
 * The head-to-head history of two managers.
 * @param {string} userOneID
 * @param {string} userTwoID
 * @param {boolean} playoffs false: their regular-season meetings; true: only their playoff meetings
 */
export const getRivalryMatchups = async (userOneID, userTwoID, playoffs = false) => {
    if(!userOneID || !userTwoID) {
        return;
    }

    let curLeagueID = leagueID;

	const [nflState, teamManagers] = await waitForAll(
		getNflState(),
		getLeagueTeamManagers(),
	).catch((err) => { console.error(err); });

	let week = 1;
	if(nflState.season_type == 'regular') {
		week = nflState.display_week;
	} else if(nflState.season_type == 'post') {
		week = 18;
	}

    const rivalry = {
        points: {
            one: 0,
            two: 0,
        },
        wins: {
            one: 0,
            two: 0,
        },
        ties: 0,
        matchups: []
    }

    while(curLeagueID && curLeagueID != 0) {
        const leagueData = await getLeagueData(curLeagueID).catch((err) => { console.error(err); });
        const year = leagueData.season;
        const rosterIDOne = getRosterIDFromManagerIDAndYear(teamManagers, userOneID, year);
        const rosterIDTwo = getRosterIDFromManagerIDAndYear(teamManagers, userTwoID, year);
        if(!rosterIDOne || !rosterIDTwo || rosterIDOne == rosterIDTwo) {
            curLeagueID = leagueData.previous_league_id;
            week = 18;
            continue;
        }

        if(playoffs) {
            // The season being played right now has rounds with no result yet: the round in
            // progress, and the ones after it. Every other season is over.
            const live = curLeagueID == leagueID && leagueData.status != 'complete' && nflState.season_type == 'regular';
            const meetings = await getPlayoffMeetings(curLeagueID, rosterIDOne, rosterIDTwo, live ? week : 99).catch((err) => { console.error(err); return []; });
            for(const {matchup, week: meetingWeek, round, tier} of meetings) {
                addMeeting(rivalry, {matchup, week: meetingWeek, year, round, tier});
            }
            curLeagueID = leagueData.previous_league_id;
            week = 18;
            continue;
        }

        // pull in all matchup data for the season
        const matchupsPromises = [];
        for(let i = 1; i < leagueData.settings.playoff_week_start; i++) {
            matchupsPromises.push(fetch(`https://api.sleeper.app/v1/league/${curLeagueID}/matchups/${i}`, {compress: true}))
        }
        const matchupsRes = await waitForAll(...matchupsPromises);

        // convert the json matchup responses
        const matchupsJsonPromises = [];
        for(const matchupRes of matchupsRes) {
            const data = matchupRes.json();
            matchupsJsonPromises.push(data)
            if (!matchupRes.ok) {
                throw new Error(data);
            }
        }
        const matchupsData = await waitForAll(...matchupsJsonPromises).catch((err) => { console.error(err); }).catch((err) => { console.error(err); });

        // process all the matchups
        for(let i = 1; i < matchupsData.length + 1; i++) {
            const processed = processRivalryMatchups(matchupsData[i - 1], i, rosterIDOne, rosterIDTwo);
            if(processed) {
                const {matchup, week} = processed;
                addMeeting(rivalry, {matchup, week, year});
            }
        }
        curLeagueID = leagueData.previous_league_id;
        week = 18;
    }

    rivalry.matchups.sort((a, b) => {
        var yearOrder = b.year - a.year;
        var weekOrder = b.week - a.week;
        return yearOrder || weekOrder;
    });

	return rivalry;
}

// add one meeting to the rivalry: its points, who won it, and the matchup itself
const addMeeting = (rivalry, {matchup, week, year, round, tier}) => {
    const sideAPoints = matchup[0].points.reduce((t, nV) => t + nV, 0);
    const sideBPoints = matchup[1].points.reduce((t, nV) => t + nV, 0);
    rivalry.points.one += sideAPoints;
    rivalry.points.two += sideBPoints;
    if(sideAPoints > sideBPoints) {
        rivalry.wins.one++;
    } else if(sideAPoints < sideBPoints) {
        rivalry.wins.two++;
    } else {
        rivalry.ties++;
    }
    rivalry.matchups.push({week, year, matchup, round, tier});
}

/**
 * The playoff games two rosters played against each other in one season: the title path only
 * (the 3rd and 5th place games are consolation games, kept apart by the bracket).
 * @param {string} queryLeagueID the season's league
 * @param {number} rosterIDOne
 * @param {number} rosterIDTwo
 * @param {number} unplayedFrom the first week with no result yet (99 for a finished season)
 * @returns {Object[]} [{matchup, week, round, tier}] with matchup[0] the first roster's side
 */
const getPlayoffMeetings = async (queryLeagueID, rosterIDOne, rosterIDTwo, unplayedFrom) => {
    const {playoffsStart, champs} = await getBrackets(queryLeagueID);
    const rounds = champs?.bracket || [];
    const meetings = [];
    // a round is one week, or two where the league plays it that way
    let roundStart = playoffsStart;
    for(let i = 0; i < rounds.length; i++) {
        let roundWeeks = 1;
        for(const game of rounds[i]) {
            for(const side of game) {
                roundWeeks = Math.max(roundWeeks, Object.keys(side?.points || {}).length || 1);
            }
        }
        const left = rounds.length - 1 - i;
        const round = left == 0 ? 'Championship' : left == 1 ? 'Semi-Finals' : `Round ${i + 1}`;
        // the round's metal, for the banner over the matchup
        const tier = left == 0 ? 'gold' : left == 1 ? 'silver' : 'bronze';
        for(const game of rounds[i]) {
            const ids = [game[0]?.roster_id, game[1]?.roster_id];
            if(!ids[0] || !ids[1]) continue; // a bye
            if(!(ids.some(id => id == rosterIDOne) && ids.some(id => id == rosterIDTwo))) continue;
            if(roundStart + roundWeeks - 1 >= unplayedFrom) continue; // still being played, or not yet
            // a two-week game carries a lineup for each week: laid end to end, the points add up
            const flatten = (side) => {
                let starters = [], points = [];
                for(const k in (side.points || {})) {
                    starters = starters.concat(side.starters?.[k] || []);
                    points = points.concat(side.points[k] || []);
                }
                return {roster_id: side.roster_id, starters, points};
            }
            const matchup = [flatten(game[0]), flatten(game[1])];
            if(matchup[0].roster_id == rosterIDTwo) {
                matchup.push(matchup.shift());
            }
            const total = matchup[0].points.concat(matchup[1].points).reduce((t, nV) => t + nV, 0);
            if(!(total > 0)) continue; // nobody has played
            meetings.push({matchup, week: roundStart, round, tier});
        }
        roundStart += roundWeeks;
    }
    return meetings;
}

const processRivalryMatchups = (inputMatchups, week, rosterIDOne, rosterIDTwo) => {
	if(!inputMatchups || inputMatchups.length == 0) {
		return false;
	}
	const matchups = {};
	for(const match of inputMatchups) {
        if(match.roster_id == rosterIDOne || match.roster_id == rosterIDTwo) {
            if(!matchups[match.matchup_id]) {
                matchups[match.matchup_id] = [];
            }
            matchups[match.matchup_id].push({
                roster_id: match.roster_id,
                starters: match.starters,
                points: match.starters_points,
            })
        }
	}
    const keys = Object.keys(matchups);
    const matchup = matchups[keys[0]];
    // if the two teams played each other, there will only be one matchup, or if
    // there is one matchup that only has half the matchup, then one of the teams wasn't in the league yet
    if(keys.length > 1 || matchup.length == 1) {
        return;
    }
    // make sure that the order matches
    if(matchup[0].roster_id == rosterIDTwo) {
        const two = matchup.shift();
        matchup.push(two);
    }
	return {matchup, week};
}
