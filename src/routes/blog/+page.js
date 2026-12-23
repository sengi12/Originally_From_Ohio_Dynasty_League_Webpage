
import { enableBlog, getBlogPosts, getLeagueTeamManagers } from '$lib/utils/helper';
import { loadManagersSafely } from '$lib/BlogPosts/mentions';

export function load({ url, fetch }) {
    if(!enableBlog) return false;

    const queryPage = url?.searchParams?.get('page') || 1;
    const filterKey = url?.searchParams?.get('filter') || '';
    const postsData = getBlogPosts(fetch);
    // the blog still works without the managers (names, avatars and @mention links), so don't let a failed request break the page
    const leagueTeamManagersData = loadManagersSafely(getLeagueTeamManagers());

    return {
        queryPage,
        postsData,
        filterKey,
        leagueTeamManagersData,
    };
}