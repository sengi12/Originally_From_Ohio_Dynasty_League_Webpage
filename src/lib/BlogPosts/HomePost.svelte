<script>
    import { onMount } from "svelte";
	import LinearProgress from '@smui/linear-progress';
    import Post from "./Post.svelte";
    import { getBlogPosts, getLeagueTeamManagers, waitForAll } from "$lib/utils/helper";
    import { loadManagersSafely } from "./mentions";

    const lang = "en-US";

    let post;
    let createdAt;
    let id;
    let loading = true;
    let leagueTeamManagers = {};

    // Contentful posts are shown when they are marked as featured,
    // markdown posts (/src/posts) don't have that field: the most recent one is shown
    const pickPost = (posts) => {
        const singlePost = posts.find(p => p.fields.featured) ?? posts.find(p => p.fields.html);
        if(!singlePost) return;
        createdAt = singlePost.sys.createdAt;
        post = singlePost.fields;
        id = singlePost.sys.id;
    }

    onMount(async() => {
        const [{posts, fresh}, leagueTeamManagersData] = await waitForAll(getBlogPosts(null), loadManagersSafely(getLeagueTeamManagers()));
		leagueTeamManagers = leagueTeamManagersData;
        pickPost(posts);

        if(!fresh) {
		    const {posts} = await getBlogPosts(null, true);
            pickPost(posts);
        }
        
        loading = false;
    })
</script>

<style>
    .loading {
        display: block;
        width: 85%;
        max-width: 500px;
        margin: 80px auto;
    }

    h2 {
        font-size: 2em;
        text-align: center;
        margin-bottom: 1.5em;
    }

    .center {
        text-align: center;
        margin-bottom: 2em;
    }

    .viewAll {
        text-decoration: none;
        background-color: #920505;
        color: #fff;
        border-radius: 1em;
        padding: 0.5em 1em;
    }

    .viewAll:hover {
        background-color: #670404;
    }
</style>

{#if loading}
    <!-- promise is pending -->
    <div class="loading">
        <p>Loading Blog Posts...</p>
        <LinearProgress indeterminate />
    </div>
{:else}
    <h2>League Blog</h2>
    <Post {leagueTeamManagers} {post} {createdAt} {id} />
    <div class="center">
        <a class="viewAll" href="/blog">View More Blog Posts</a>
    </div>
{/if}