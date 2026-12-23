/*
    Helpers for the GitHub sign-in of the blog editor (Decap CMS at /admin), see BLOG.md.
    Nothing in here may log or print the client secret or an access token.
*/

export const STATE_COOKIE = 'decap_oauth_state';
export const STATE_COOKIE_OPTIONS = { path: '/api/decap', httpOnly: true, secure: true, sameSite: 'lax' };

const REQUIRED_ENV = ['GITHUB_OAUTH_CLIENT_ID', 'GITHUB_OAUTH_CLIENT_SECRET'];

// names of the environment variables that still have to be set
export const getMissingEnv = (env) => REQUIRED_ENV.filter(name => !env[name]);

// GitHub logins that are allowed to post (BLOG_EDITORS, comma separated)
export const getEditors = (env) => (env.BLOG_EDITORS || 'sengi12').split(',').map(e => e.trim().toLowerCase()).filter(e => e);

export const textResponse = (status, message) => new Response(message, {
    status,
    headers: {
        'content-type': 'text/plain; charset=utf-8',
        'cache-control': 'no-store',
    },
});

export const missingEnvResponse = (missing) => textResponse(500,
    `The blog editor sign-in is not set up: the environment variable${missing.length > 1 ? 's' : ''} ${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} missing. Add ${missing.length > 1 ? 'them' : 'it'} in the Vercel project settings and redeploy (see BLOG.md).`);

// JSON that is safe to put inside a <script> element
const scriptJSON = (value) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

/**
 * The page that hands the access token to Decap CMS, which opened this popup:
 * 1. tell the opener we're ready ("authorizing:github", contains nothing secret)
 * 2. the opener answers with the same message
 * 3. send the token, only if that answer came from our own site and only to our own site
 */
export const handshakeResponse = (token, siteOrigin) => {
    const nonce = crypto.randomUUID();
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Signing in...</title>
</head>
<body>
<p id="status">Finishing sign-in...</p>
<script nonce="${nonce}">
(function () {
    var siteOrigin = ${scriptJSON(siteOrigin)};
    var result = 'authorization:github:success:' + ${scriptJSON(JSON.stringify({ token, provider: 'github' }))};
    if (!window.opener) {
        document.getElementById('status').textContent = 'This window was not opened by the blog editor. Close it and sign in from /admin.';
        return;
    }
    function receiveMessage(e) {
        if (e.origin !== siteOrigin || e.data !== 'authorizing:github') return;
        window.removeEventListener('message', receiveMessage, false);
        window.opener.postMessage(result, siteOrigin);
    }
    window.addEventListener('message', receiveMessage, false);
    window.opener.postMessage('authorizing:github', '*');
})();
</script>
</body>
</html>
`;
    return new Response(html, {
        status: 200,
        headers: {
            'content-type': 'text/html; charset=utf-8',
            'cache-control': 'no-store',
            'referrer-policy': 'no-referrer',
            'content-security-policy': `default-src 'none'; script-src 'nonce-${nonce}'; base-uri 'none'; frame-ancestors 'none'`,
        },
    });
}
