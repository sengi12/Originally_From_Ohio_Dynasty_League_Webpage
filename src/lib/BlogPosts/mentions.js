import { managers as managersObj } from '$lib/utils/leagueInfo';

// @username, not in the middle of a word (so e-mail addresses are left alone)
const MENTION = /(^|[^\w@])@([A-Za-z0-9_]+)/g;

// text inside these elements is left untouched
const SKIP = ['a', 'code', 'pre'];

const escapeAttribute = (str) => String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Sleeper username (lowercase) -> {index in the managers array of leagueInfo.js, display name}
const getManagersByUsername = (leagueTeamManagers) => {
    const byUsername = {};
    for(const userID in leagueTeamManagers?.users) {
        const user = leagueTeamManagers.users[userID];
        if(!user?.user_name) continue;
        const index = managersObj.findIndex(m => m.managerID == String(userID));
        // only managers with a manager page can be linked to
        if(index < 0) continue;
        byUsername[String(user.user_name).toLowerCase()] = { index, name: user.display_name ?? user.user_name };
    }
    return byUsername;
}

/**
 * Turns every @username in the HTML of a markdown post into a link to that manager's page.
 * Handles that don't belong to a league manager (@all, typos, ...) are left as plain text,
 * and if anything goes wrong (managers not loaded, ...) the HTML is returned unchanged.
 */
export const linkMentions = (html, leagueTeamManagers) => {
    if(!html) return '';
    try {
        const byUsername = getManagersByUsername(leagueTeamManagers);
        if(!Object.keys(byUsername).length) return html;

        let skipDepth = 0;
        // odd entries are the tags, even entries the text in between
        const parts = html.split(/(<[^>]*>)/);
        for(let i = 0; i < parts.length; i++) {
            if(i % 2) {
                const tag = /^<(\/?)([a-zA-Z0-9]+)/.exec(parts[i]);
                if(tag && SKIP.includes(tag[2].toLowerCase())) {
                    skipDepth = Math.max(0, skipDepth + (tag[1] ? -1 : 1));
                }
                continue;
            }
            if(skipDepth) continue;
            parts[i] = parts[i].replace(MENTION, (match, before, username) => {
                const manager = byUsername[username.toLowerCase()];
                if(!manager) return match;
                return `${before}<a class="mention" href="/manager?manager=${manager.index}" title="${escapeAttribute(manager.name)}">@${username}</a>`;
            });
        }
        return parts.join('');
    } catch(e) {
        console.error(e);
        return html;
    }
}

/**
 * The blog only uses the managers for names, avatars and links, so a post should still
 * show up when they can't be loaded (Sleeper being down, ...).
 */
export const loadManagersSafely = async (leagueTeamManagersData) => {
    try {
        return (await leagueTeamManagersData) ?? {};
    } catch(e) {
        console.error(e);
        return {};
    }
}
