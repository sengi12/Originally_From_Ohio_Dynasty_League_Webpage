# The league blog

Blog posts are markdown files in [`src/posts`](src/posts). Each file is one post, and the site rebuilds itself
whenever a file is added or changed on `master`, so a new post is live a minute or two after it is published.

## Write a post in the browser

1. Go to <https://originally-from-ohio-dynasty-league.vercel.app/admin>.
2. Click **Login with GitHub**. Only the GitHub accounts listed in `BLOG_EDITORS` get in (`sengi12` by default).
3. Click **+ Blog Post**, fill in the fields and write the post. The body is markdown: use the toolbar, or flip
   the **Rich Text / Markdown** switch to type markdown directly.
4. Click **Publish**. That commits the post to `src/posts` on `master`, and Vercel redeploys the site.

Good to know:

- `@username` (a Sleeper username, like `@sengi12`) becomes a link to that manager's page. `@all` and names
  that aren't a manager stay plain text.
- A single line break starts a new line, an empty line starts a new paragraph.
- Images added with the editor's image button are saved in `static/blog-images`.
- To change or delete a post, open it from the list in the editor.

## The fields of a post

| Field | Required | What it is |
| --- | --- | --- |
| `title` | yes | Title of the post |
| `date` | yes | ISO 8601 date, `2026-12-23` or `2026-12-23T18:30:00.000Z`. Posts are sorted by it |
| `author` | yes | Sleeper username of the writer, used for the name and avatar under the post |
| `type` | yes | Category (the filter buttons on the blog page): Playoffs, Regular Season, Offseason, Draft, Trades or League History |
| `season` | no | Season the post is about, e.g. `2026` |
| `round` | no | For playoff posts, e.g. `Semi-Finals` |

## Add a post by hand

Add a file to `src/posts` and push it to `master`. The file name (without `.md`) becomes the link of the post, so
`src/posts/2026-12-23-welcome-to-the-semi-finals.md` is shown at `/blog/2026-12-23-welcome-to-the-semi-finals`.
The file starts with the fields above between two `---` lines, followed by the post in markdown:

```md
---
title: "Welcome to the Semi-Finals"
date: 2026-12-23
author: sengi12
type: Playoffs
season: 2026
round: Semi-Finals
---

Merry Christmas everyone!! What a first round for @kclark75...
```

## One-time setup of the editor

The posts themselves need no setup. The editor at `/admin` needs a GitHub OAuth App, so it can sign you in:

1. On GitHub go to **Settings → Developer settings → OAuth Apps → New OAuth App** and fill in:
   - Homepage URL: `https://originally-from-ohio-dynasty-league.vercel.app`
   - Authorization callback URL: `https://originally-from-ohio-dynasty-league.vercel.app/api/decap/callback`
2. Copy the **Client ID**, then click **Generate a new client secret** and copy the secret.
3. In Vercel open the project, go to **Settings → Environment Variables** and add:
   - `GITHUB_OAUTH_CLIENT_ID`: the client ID
   - `GITHUB_OAUTH_CLIENT_SECRET`: the client secret
   - `BLOG_EDITORS` (optional): GitHub usernames that may post, separated by commas. Defaults to `sengi12`
4. Redeploy the site (**Deployments → ⋯ → Redeploy**), environment variables only apply to new deployments.

Somebody added to `BLOG_EDITORS` also needs write access to the repository on GitHub.

## How it fits together

- `src/routes/api/getBlogPosts/+server.js` reads the files in `src/posts` and turns the markdown into HTML.
  If there are no markdown posts and the Contentful variables of the original template are set, the posts
  come from Contentful instead. Comments only exist for Contentful posts.
- `static/admin` is the editor ([Decap CMS](https://decapcms.org)), `static/admin/config.yml` its settings.
  The site address is written in that file (`base_url`, `site_url`): if the site moves to another address, change
  it there and in the OAuth App.
- `src/routes/api/decap` is the GitHub sign-in of the editor.
- Posts are shown as written (HTML inside a post is not filtered), so only let people you trust post.
