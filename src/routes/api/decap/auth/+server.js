import { env } from '$env/dynamic/private';
import { redirect } from '@sveltejs/kit';
import { STATE_COOKIE, STATE_COOKIE_OPTIONS, getMissingEnv, missingEnvResponse } from '$lib/server/decapAuth';

// First step of the blog editor sign-in (Decap CMS opens this in a popup): send the user to GitHub
export function GET({ url, cookies }) {
    const missing = getMissingEnv(env);
    if(missing.length) return missingEnvResponse(missing);

    // random value that GitHub has to hand back to the callback, so a sign-in can't be started by another site
    const state = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, '0')).join('');
    cookies.set(STATE_COOKIE, state, { ...STATE_COOKIE_OPTIONS, maxAge: 600 });

    const authorize = new URL('https://github.com/login/oauth/authorize');
    authorize.searchParams.set('client_id', env.GITHUB_OAUTH_CLIENT_ID);
    authorize.searchParams.set('redirect_uri', `${url.origin}/api/decap/callback`);
    // the repository is public, so the editor doesn't need access to private repositories
    authorize.searchParams.set('scope', 'public_repo');
    authorize.searchParams.set('state', state);

    redirect(302, authorize.toString());
}
