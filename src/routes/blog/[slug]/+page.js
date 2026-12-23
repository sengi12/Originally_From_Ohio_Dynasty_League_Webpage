
import { enableBlog, getBlogPosts, getLeagueTeamManagers } from '$lib/utils/helper';
import { loadManagersSafely } from '$lib/BlogPosts/mentions';

export function load({ fetch, params }) {
    if(!enableBlog) return false;
    
    const postID = params.slug;
    const postsData = getBlogPosts(fetch);
    // the blog still works without the managers (names, avatars and @mention links), so don't let a failed request break the page
    const leagueTeamManagersData = loadManagersSafely(getLeagueTeamManagers());

    return {
        postsData,
        postID,
        leagueTeamManagersData,
    };
}