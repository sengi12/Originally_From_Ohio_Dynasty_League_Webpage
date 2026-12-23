import vercel from '@sveltejs/adapter-vercel';
import node from '@sveltejs/adapter-node';

const dockerBuild = process.env.DOCKER_BUILD

// On Vercel the adapter uses the Node version of the build (package.json "engines"). Off Vercel
// this version of the adapter only knows Node up to 22 and stops the build on anything newer,
// so name a runtime it knows for a local build (the output of a local build is not deployed).
const nodeMajor = Number(process.version.slice(1).split('.')[0]);
const vercelOptions = (!process.env.VERCEL && nodeMajor > 22) ? { runtime: 'nodejs22.x' } : {};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: dockerBuild ? node() : vercel(vercelOptions),
	}
};

export default config;
