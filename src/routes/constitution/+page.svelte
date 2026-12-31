<script>
    import { dues, leagueName } from '$lib/utils/helper';

    // The constitution, as data: sections, their rules, and each rule's text. A string is a
    // paragraph, {list} a bulleted list, {ordered} a numbered one, {payouts} the payout table,
    // and {confirm} a question still open with the commissioner (shown on the draft only).
    const pool = dues * 12;
    const weeklyHigh = 10, weeks = 14, regSeasonChamp = 50, second = 110;
    const first = pool - weeklyHigh * weeks - regSeasonChamp - second;

    const sections = [
        { title: 'Rosters', rules: [
            { title: 'Roster Size and Lineup', body: [
                'Each team carries 24 players: 9 starters and 15 on the bench. Injured reserve and the taxi squad (1.2, 1.3) are on top of that.',
                { list: ['QB', 'RB', 'RB', 'WR', 'WR', 'WR', 'TE', 'FLEX (RB/WR/TE)', 'FLEX (RB/WR/TE)'], label: 'Starters' },
                'There are no position maximums, on the roster or in the lineup. The only positional requirement is the starting lineup itself: each starting slot takes a player of that position.',
            ]},
            { title: 'Injured Reserve', body: [
                'Each team has 5 injured reserve slots. A player may be placed on injured reserve only while Sleeper lists him as IR. Out, doubtful and suspended players do not qualify.',
            ]},
            { title: 'Taxi Squad', body: [
                'Each team has 5 taxi squad slots, for players in their first or second NFL season only.',
                'The taxi squad must be set by kickoff of the first game of the NFL season.',
            ]},
            { title: 'Trading', body: [
                'Players and draft picks may be traded. Trades process immediately. There are no vetoes.',
                'Draft picks may be traded up to three drafts ahead, as in the NFL.',
                'The trade deadline is Week 12.',
                { confirm: 'Is there a specific day and time for the Week 12 deadline? And can FAAB dollars be traded?' },
                { confirm: 'The old page banned re-acquiring a player you traded away within 6 weeks ("lending players"). Keep that rule, change it, or drop it?' },
            ]},
            { title: 'Collusion', body: [
                'If a majority of the league believes a trade or roster move is collusion, the commissioner investigates and decides whether to step in.',
                'The standard is the one the NFL uses for replay: the evidence must be clear and obvious before the commissioner reverses or blocks a trade or a roster move. Managers are otherwise free to run their teams as they see fit.',
                'There are no set penalties for collusion at this time. Penalties are on the docket for the 2027 offseason (Section 9).',
                { confirm: 'Who investigates when the commissioner is one of the managers in the trade?' },
            ]},
            { title: 'Waivers', body: [
                `Waivers run on FAAB. Each team starts the season with a $100 budget, and $0 bids are allowed. Budgets reset every season.`,
                'Each week, waivers first run on Wednesday at 12:00 PM Eastern. After that they run every day at 12:00 PM Eastern for players whose games have not yet started.',
            ]},
        ]},
        { title: 'Regular Season', rules: [
            { title: 'Schedule', body: [
                'The regular season is 14 weeks. With 12 teams, every team plays each of the other 11 once and plays three teams a second time.',
            ]},
            { title: 'Strength of Season Schedule', body: [
                'The three opponents a team plays twice are decided by the previous season. The league is split into thirds by how teams finished: the top four, the middle four and the bottom four. Each team plays the other three teams in its own third twice.',
                'The commissioner builds the schedule by hand until Sleeper allows it to be set automatically.',
                { confirm: 'What decides the thirds: final standings including the playoffs, regular-season record, or points?' },
            ]},
            { title: 'Schedule Release', body: [
                'Schedule slots are randomized, and the schedule is released around the time the NFL releases its own.',
            ]},
            { title: 'League Median', body: [
                'Every week each team plays two games: its head-to-head matchup, and a game against the league median. The six highest-scoring teams of the week win the median game and the six lowest lose it.',
                'Both results count in the standings, so a 14-week season is 28 results.',
            ]},
        ]},
        { title: 'Drafting', rules: [
            { title: 'Rookie Draft', body: [
                'The rookie draft is 5 rounds, rookies only, with 8 hours for each pick. It is a linear draft: the order is the same in every round, apart from traded picks.',
                'The draft is held on the Friday after May 12. The aim is one to two weeks after the NFL draft and not much longer. Draft prep is king.',
            ]},
            { title: 'Draft Order', body: [
                { ordered: [
                    'Picks 1 to 6 go to the six teams that missed the playoffs, in reverse order of Max PF for the season: the lowest Max PF picks first.',
                    'Picks 7 to 10 go to the four playoff teams that did not reach the championship game, in reverse order of their record entering the playoffs.',
                    'Pick 11 goes to the runner-up.',
                    'Pick 12 goes to the champion.',
                ]},
                'Max PF is the most points a team could have scored with a perfect lineup every week. Ordering by it gives the best picks to the teams that were actually the weakest, and it removes the reward for benching good players: the only way to lower your Max PF is to trade those players away, which keeps the league active and rewards playing spoiler.',
                { confirm: 'For picks 7 to 10, is it worst record first, and what breaks a tie?' },
            ]},
            { title: 'Roster Cutdown', body: [
                'The bench does not expand for the draft. By the start of the regular season every roster must be back at its legal size, so each drafted player who is kept must be matched by a player who is dropped or moved to the taxi squad.',
            ]},
        ]},
        { title: 'Scoring', rules: [
            { title: 'Scoring System', body: [
                'Scoring is half-point PPR. The full table is in the Sleeper app. The settings that differ most from a standard league:',
                { list: ['Every touchdown is 6 points, passing touchdowns included', 'Interceptions are -2', 'Receptions are 0.5', 'Passing yards are 1 point per 25; rushing and receiving yards are 1 point per 10'] },
                'The scoring system changes only through the rule change process in Section 9.',
            ]},
        ]},
        { title: 'Postseason', rules: [
            { title: 'Playoffs', body: [
                'Six teams make the playoffs. The top two seeds have a bye in the first round. Each round is one week: Round 1 in Week 15, the semi-finals in Week 16 and the championship in Week 17.',
                'Seeding follows the regular-season standings, median games included.',
            ]},
            { title: 'Tiebreakers', body: [
                { confirm: 'What breaks a tie in the standings? The old page listed points for, head-to-head record, division record, points against, then a coin flip. The league has no divisions now, so that list needs your call.' },
            ]},
        ]},
        { title: 'Competitive Integrity', rules: [
            { title: 'Tanking', body: [
                'The draft order (3.2) is built so that losing on purpose does not pay: draft position comes from Max PF, not from record.',
                'Formal anti-tank rules for rosters and lineups are on the docket for the 2027 offseason (Section 9).',
                'No rule penalizes a lineup today. Managers are expected to start players who are active, because a lineup affects more than its own matchup: it moves the league median, and with it other teams\' playoff spots and draft picks. Sleeper\'s auto-sub is on, so a backup can be named for any starter who is questionable.',
            ]},
        ]},
        { title: 'Managers', rules: [
            { title: 'Leaving the League', body: [
                'A manager who leaves the league pays the dues for every future season in which they have traded away draft picks, so that a new manager is not handed a stripped team at full price.',
            ]},
            { title: 'Replacing a Manager', body: [
                'When a manager leaves, the commissioner finds a replacement.',
                { confirm: 'The old page gave an incoming manager 50% off their first year and said a manager could be removed for repeatedly failing to set a lineup. Are either of those real rules?' },
            ]},
        ]},
        { title: 'League Finances', rules: [
            { title: 'Dues', body: [
                `Dues are $${dues} a year, for a pool of $${pool}.`,
                { confirm: 'How and when are dues collected, and what does it take to raise them? The old page said LeagueSafe, by August 1, with a two-thirds vote to raise dues.' },
            ]},
            { title: 'Payouts', body: [
                { payouts: [
                    ['Champion', `$${first}`],
                    ['Runner-up', `$${second}`],
                    ['Regular-season champion', `$${regSeasonChamp}`],
                    [`Weekly high score ($${weeklyHigh} a week for ${weeks} weeks)`, `$${weeklyHigh * weeks}`],
                ], total: `$${pool}` },
                'The regular-season champion is the team with the best regular-season record, the top seed. Ties follow the tiebreakers in 5.2.',
            ]},
        ]},
        { title: 'Rule Changes', rules: [
            { title: 'Offseason Window', body: [
                'Every offseason the league votes on rule changes in March, in the same week the NFL votes on its own. Any manager may propose a change at any time during the season or the offseason, and the commissioner keeps the docket.',
                'A change that would alter the value of draft picks already traded may be phased in over several seasons, as the league did when it changed the scoring of passing touchdowns.',
                { confirm: 'How many votes pass a rule: a simple majority (7 of 12) or two-thirds (8 of 12)?' },
            ]},
            { title: '2027 Docket', body: [
                'Raised during the 2026 season, to be voted on in March 2027, with the options managers have put forward so far:',
                { list: [
                    'The trade deadline, now Week 12. Options raised: move it to the end of Week 14, the end of the regular season, or remove it. Trading during the playoffs drew objections.',
                    'Anti-tank rules for rosters and lineups. Option raised: add 10 points to a non-playoff team\'s Max PF each time it starts a player who is inactive, on bye, or not on its roster.',
                    'Cutting down roster length, to make waivers matter more. Options raised: cut a draft round along with it, and phase the change in over several seasons so that picks already traded keep their value.',
                    'Penalties for collusion.',
                ] },
            ]},
        ]},
    ];

    const els = {};
    const goToSection = (key) => {
        const el = els[key];
        if(!el) return;
        const top = el.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({left: 0, top, behavior: 'smooth'});
    }
</script>

<style>
    .constitution {
        position: relative;
        z-index: 1;
        width: 92%;
        max-width: 800px;
        margin: 8em auto 10em;
    }

    h1 {
        font-size: 2em;
        line-height: 1.2em;
        text-align: center;
        margin: 2em 0 1.5em;
    }

    h2 {
        font-size: 1.5em;
        line-height: 1.2em;
    }

    h3 {
        text-decoration: underline;
        font-size: 1.3em;
        line-height: 1.2em;
    }

    h4 {
        text-decoration: underline;
        margin-left: 2em;
        font-size: 1.2em;
        line-height: 1.2em;
    }

    h5 {
        margin-left: 6em;
        font-size: 0.8em;
        line-height: 1.1em;
    }

    .subBlock {
        margin-left: 2.4em;
    }

    .sectionHeading {
        margin: 4em 0 1.5em;
    }

    .subSectionHeading {
        margin: 1.5em 0 1.5em;
    }

    .underscore {
        text-decoration: underline;
    }

    .right {
        text-align: right;
    }

    .positionMaximums td {
        min-width: 3em;
    }

    .noUnderscore {
        text-decoration: none;
    }

    .clickable {
        cursor: pointer;
    }

    .clickable:hover {
        color: #00316b;
    }

    p, li {
        color: #777;
    }

    li {
        margin: 0.35em 0;
    }

    .payouts {
        border-collapse: collapse;
        margin: 1em 0 1em 0;
    }

    .payouts td {
        padding: 0.35em 1.5em 0.35em 0;
        color: #777;
        border-bottom: 1px solid var(--ddd);
    }

    .payouts .total td {
        font-weight: 700;
        border-bottom: none;
    }

    /* a rule still waiting on the commissioner: shown on the draft, removed before this is published */
    .toConfirm {
        border-left: 4px solid #d99a00;
        background: rgba(217, 154, 0, 0.12);
        padding: 0.7em 1em;
        margin: 1em 0;
        color: var(--g555);
        font-size: 0.92em;
    }

    .toConfirm b {
        color: #b07a00;
    }
</style>

<div class="constitution">
    <h1 class="noUnderscore">{leagueName.toUpperCase()} CONSTITUTION</h1>

    <h2 class="noUnderscore">TABLE OF CONTENTS</h2>

    {#each sections as section, s}
        <h3 class="noUnderscore clickable" onclick={() => goToSection(`${s + 1}`)}>Section {s + 1}: {section.title}</h3>
        {#each section.rules as rule, r}
            <h4 class="noUnderscore clickable" onclick={() => goToSection(`${s + 1}.${r + 1}`)}>{s + 1}.{r + 1} {rule.title}</h4>
        {/each}
    {/each}

    <hr />

    {#each sections as section, s}
        <h2 class="sectionHeading" bind:this={els[`${s + 1}`]}>Section {s + 1} {section.title}</h2>

        {#each section.rules as rule, r}
            <h3 class="subSectionHeading" bind:this={els[`${s + 1}.${r + 1}`]}>{s + 1}.{r + 1} {rule.title}</h3>

            {#each rule.body as part}
                {#if typeof part == "string"}
                    <p>{part}</p>
                {:else if part.list}
                    {#if part.label}<p class="underscore">{part.label}</p>{/if}
                    <ul>
                        {#each part.list as item}<li>{item}</li>{/each}
                    </ul>
                {:else if part.ordered}
                    <ol>
                        {#each part.ordered as item}<li>{item}</li>{/each}
                    </ol>
                {:else if part.payouts}
                    <table class="payouts">
                        <tbody>
                            {#each part.payouts as row}
                                <tr><td>{row[0]}</td><td class="right">{row[1]}</td></tr>
                            {/each}
                            <tr class="total"><td>Total</td><td class="right">{part.total}</td></tr>
                        </tbody>
                    </table>
                {:else if part.confirm}
                    <p class="toConfirm"><b>To confirm:</b> {part.confirm}</p>
                {/if}
            {/each}
        {/each}
    {/each}
</div>
