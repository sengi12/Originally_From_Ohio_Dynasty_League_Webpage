import { env } from '$env/dynamic/private';
import { STATE_COOKIE, STATE_COOKIE_OPTIONS, getMissingEnv, getEditors, missingEnvResponse, textResponse, handshakeResponse } from '$lib/server/decapAuth';

const USER_AGENT = 'league-page-blog-editor';

// the token of somebody who isn't allowed to post is of no use to us, so withdraw it (best effort)
const revokeToken = async (token) => {
    try {
        await fetch(`https://api.github.com/applications/${encodeURIComponent(env.GITHUB_OAUTH_CLIENT_ID)}/token`, {
            method: 'DELETE',
            headers: {
                'accept': 'application/vnd.github+json',
                'authorization': `Basic ${btoa(`${env.GITHUB_OAUTH_CLIENT_ID}:${env.GITHUB_OAUTH_CLIENT_SECRET}`)}`,
                'content-type': 'application/json',
                'user-agent': USER_AGENT,
            },
            body: JSON.stringify({ access_token: token }),
        });
    } catch(e) {
        // nothing to do, the token is thrown away either way
    }
}

// Second step of the blog editor sign-in: GitHub sends the user back here with a code
export async function GET({ url, cookies }) {
    const missing = getMissingEnv(env);
    if(missing.length) return missingEnvResponse(missing);

    const expectedState = cookies.get(STATE_COOKIE);
    cookies.delete(STATE_COOKIE, STATE_COOKIE_OPTIONS);

    const state = url.searchParams.get('state');
    if(!expectedState || !state || state !== expectedState) {
        return textResponse(403, 'This sign-in could not be verified (it may have expired). Close this window and try again from the blog editor.');
    }

    const code = url.searchParams.get('code');
    if(!code) {
        // GitHub sends ?error=access_denied when the user doesn't authorize the app
        return textResponse(400, 'GitHub did not complete the sign-in. Close this window and try again from the blog editor.');
    }

    let token;
    try {
        const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
            method: 'POST',
            headers: {
                'accept': 'application/json',
                'content-type': 'application/json',
                'user-agent': USER_AGENT,
            },
            body: JSON.stringify({
                client_id: env.GITHUB_OAUTH_CLIENT_ID,
                client_secret: env.GITHUB_OAUTH_CLIENT_SECRET,
                code,
                redirect_uri: `${url.origin}/api/decap/callback`,
            }),
        });
        token = (await tokenRes.json())?.access_token;
    } catch(e) {
        token = null;
    }
    if(!token || typeof token !== 'string') {
        return textResponse(502, 'GitHub did not accept the sign-in. Check GITHUB_OAUTH_CLIENT_ID and GITHUB_OAUTH_CLIENT_SECRET (see BLOG.md), then close this window and try again.');
    }

    // who is this? only the editors of the blog get to keep their token
    let login;
    try {
        const userRes = await fetch('https://api.github.com/user', {
            headers: {
                'accept': 'application/vnd.github+json',
                'authorization': `Bearer ${token}`,
                'user-agent': USER_AGENT,
            },
        });
        login = userRes.ok ? (await userRes.json())?.login : null;
    } catch(e) {
        login = null;
    }
    if(!login || typeof login !== 'string') {
        await revokeToken(token);
        return textResponse(502, 'Could not check with GitHub who is signing in. Close this window and try again.');
    }
    if(!getEditors(env).includes(login.toLowerCase())) {
        await revokeToken(token);
        return textResponse(403, `The GitHub account ${login} is not allowed to post on this blog.`);
    }

    return handshakeResponse(token, url.origin);
}
