<script>
    import { linkMentions } from "./mentions";

    // html is the rendered markdown of a post from /src/posts (fields.html)
    export let html = '', leagueTeamManagers = {};

    // re-runs once the managers are loaded, until then (or if they fail to load) the @mentions stay plain text
    $: rendered = linkMentions(html, leagueTeamManagers);
</script>

<style>
    /*
        Markdown gives plain tags (h1, p, ...) without the classes of the Contentful renderer
        (.heading-1, .bodyParagraph, ...), these styles give them the same look
    */
    .markdownBody :global(h1),
    .markdownBody :global(h2),
    .markdownBody :global(h3),
    .markdownBody :global(h4),
    .markdownBody :global(h5),
    .markdownBody :global(h6) {
        margin: 0.4em 0;
        padding: 0 2em;
        text-align: center;
    }

    .markdownBody :global(h1) {
        font-size: 1.9em;
    }

    .markdownBody :global(h2) {
        font-size: 1.8em;
    }

    .markdownBody :global(h3) {
        font-size: 1.7em;
    }

    .markdownBody :global(h4) {
        font-size: 1.6em;
    }

    .markdownBody :global(h5) {
        font-size: 1.5em;
    }

    .markdownBody :global(h6) {
        font-size: 1.4em;
    }

    .markdownBody :global(p) {
        margin: 1em 0;
        padding: 0 2em;
        overflow-wrap: break-word;
    }

    .markdownBody :global(ul),
    .markdownBody :global(ol) {
        margin: 1em 0;
        padding: 0 2em 0 4em;
    }

    .markdownBody :global(li ul),
    .markdownBody :global(li ol) {
        margin: 0.25em 0;
        padding: 0 0 0 1.5em;
    }

    .markdownBody :global(li p) {
        margin: 0.5em 0;
        padding: 0;
    }

    .markdownBody :global(blockquote) {
        border-left: 3px solid rgb(231, 235, 238);
        margin: 1em 2em;
        padding: 0 0 0 0.875em;
    }

    .markdownBody :global(blockquote p) {
        padding: 0;
    }

    .markdownBody :global(blockquote ul),
    .markdownBody :global(blockquote ol) {
        padding: 0 0 0 2em;
    }

    .markdownBody :global(a) {
        color: var(--g111);
    }

    .markdownBody :global(a.mention) {
        color: var(--blueOne);
        font-weight: 500;
        text-decoration: none;
    }

    .markdownBody :global(a.mention:hover) {
        text-decoration: underline;
    }

    .markdownBody :global(img) {
        display: block;
        max-width: 100%;
        height: auto;
        margin: 0 auto;
    }

    .markdownBody :global(hr) {
        border: 0;
        height: 1px;
        margin: 1.5em 2em;
        background: var(--ddd);
    }

    .markdownBody :global(code) {
        font-family: 'Roboto Mono', monospace;
        font-size: 0.9em;
        padding: 0.1em 0.35em;
        border-radius: 0.3em;
        background-color: var(--eee);
    }

    .markdownBody :global(pre) {
        margin: 1em 2em;
        padding: 1em;
        border-radius: 0.5em;
        background-color: var(--eee);
        overflow-x: auto;
    }

    .markdownBody :global(pre code) {
        padding: 0;
        background: none;
    }

    .markdownBody :global(table) {
        width: calc(100% - 4em);
        min-width: 0;
        margin: 1em 2em;
        border: 1px solid var(--ddd);
        border-collapse: collapse;
    }

    .markdownBody :global(th) {
        padding: 0.8em 0.5em;
        background-color: var(--blueOne);
        color: #fff;
    }

    .markdownBody :global(td) {
        padding: 0.5em;
        text-align: center;
    }
</style>

<div class="markdownBody">
    {@html rendered}
</div>
