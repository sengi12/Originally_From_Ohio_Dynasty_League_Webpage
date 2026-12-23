import contentful from 'contentful';
import { json, error } from '@sveltejs/kit';
import fm from 'front-matter';
import { Marked } from 'marked';

/*
    Blog posts are markdown files in /src/posts (see BLOG.md).
    They are bundled at build time, so a new post goes live with the next deploy.
    The response keeps the envelope the Contentful blog used ({total, items: [{sys, fields}]}),
    with the rendered markdown in fields.html instead of a rich text document in fields.body.
*/
const rawPosts = import.meta.glob('/src/posts/*.md', { query: '?raw', import: 'default', eager: true });

const marked = new Marked({ gfm: true, breaks: true });

const DATE_ONLY = /^date:[ \t]*['"]?(\d{4}-\d{2}-\d{2})['"]?[ \t]*$/m;

// a date without a time ("2026-12-23") is kept as is, so that it is shown as that
// calendar day in every time zone; anything else becomes a full ISO 8601 timestamp
const getCreatedAt = (attributes, frontmatter, slug) => {
    const dateOnly = DATE_ONLY.exec(frontmatter ?? '');
    if(dateOnly) return dateOnly[1];

    const d = attributes.date instanceof Date ? attributes.date : new Date(attributes.date);
    if(attributes.date && !isNaN(d)) return d.toISOString();

    // no usable date in the front matter, fall back to the date in the file name
    const fromSlug = /^\d{4}-\d{2}-\d{2}/.exec(slug);
    if(fromSlug && !isNaN(Date.parse(fromSlug[0]))) return fromSlug[0];
    return null;
}

const parsePost = (path, raw) => {
    const slug = path.split('/').pop().replace(/\.md$/, '');
    const { attributes, body, frontmatter } = fm(raw);

    const createdAt = getCreatedAt(attributes, frontmatter, slug);
    if(!createdAt) {
        console.error(`Skipping blog post ${slug}: no valid date in the front matter`);
        return null;
    }

    const fields = {
        title: String(attributes.title ?? slug),
        type: String(attributes.type ?? 'General'),
        author: String(attributes.author ?? 'League'),
        html: marked.parse(body),
    };
    if(attributes.season != null && attributes.season !== '') fields.season = attributes.season;
    if(attributes.round != null && attributes.round !== '') fields.round = String(attributes.round);

    return { sys: { id: slug, createdAt }, fields };
}

const markdownPosts = [];
for(const path in rawPosts) {
    // one broken file should not take the whole blog down
    try {
        const post = parsePost(path, rawPosts[path]);
        if(post) markdownPosts.push(post);
    } catch(e) {
        console.error(`Skipping blog post ${path}: ${e.message}`);
    }
}
markdownPosts.sort((a, b) => Date.parse(b.sys.createdAt) - Date.parse(a.sys.createdAt));

export async function GET() {
    if(markdownPosts.length) {
        return json({ total: markdownPosts.length, items: markdownPosts });
    }

    // no markdown posts: use the Contentful blog if it has been set up, otherwise the blog is just empty
    if(!import.meta.env.VITE_CONTENTFUL_CLIENT_ACCESS_TOKEN) {
        return json({ total: 0, items: [] });
    }
    const client = contentful.createClient({
        // This is the space ID. A space is like a project folder in Contentful terms
        space: import.meta.env.VITE_CONTENTFUL_SPACE,
        // This is the access token for this space. Normally you get both ID and the token in the Contentful web app
        accessToken: import.meta.env.VITE_CONTENTFUL_CLIENT_ACCESS_TOKEN
    });
	const data = await client.getEntries({content_type: 'blog_post'})
        .catch(e=> {
            console.error(e);
            throw error(500, "Problem retrieving blog posts");
        });

    return json(data);
}
