<script>
	import NavSmall from './NavSmall.svelte';
	import NavLarge from './NavLarge.svelte';
    import { page } from '$app/state';
	import IconButton from '@smui/icon-button';
	import { Icon } from '@smui/common';
	import { onMount } from 'svelte';
	import { getNflState } from '$lib/utils/helper';

	// season year rendered on the logo; guess from the date (Jan/Feb still belong
	// to the previous season), then correct from the Sleeper NFL state
	const now = new Date();
	let seasonYear = $state(now.getMonth() < 2 ? now.getFullYear() - 1 : now.getFullYear());
	onMount(async () => {
		try {
			const nflState = await getNflState();
			const season = parseInt(nflState?.league_season ?? nflState?.season);
			if(season) seasonYear = season;
		} catch (error) {
			console.error(error);
		}
	});

	// toggle dark mode
	let darkTheme = $state(typeof window === "undefined" || window.matchMedia("(prefers-color-scheme: dark)").matches);
	function switchTheme(currentTheme) {
		currentTheme = !currentTheme;
		let themeLink = document.head.querySelector("#theme");
		if (!themeLink) {
			themeLink = document.createElement("link");
			themeLink.rel = "stylesheet";
			themeLink.id = "theme";
		}
		themeLink.href = `/smui${currentTheme ? "" : "-dark"}.css`;
		document.head
		.querySelector('link[href="/smui-dark.css"]')
		.insertAdjacentElement("afterend", themeLink);
	}
</script>

<svelte:head>
	<title>{!page.url.pathname[1] ? 'Home' : page.url.pathname[1].toUpperCase() + page.url.pathname.slice(2)} | League Page</title>
</svelte:head>

<style>
	a {
		display: table;
    	margin: 0 auto;
	}
	nav {
		background-color: var(--fff);
		position: relative;
		z-index: 2;
		border-bottom: 1px solid #00316b;
		box-shadow: 0 0 8px 0 #00316b;
	}

	#logo {
		width: 80px;
		aspect-ratio: 774 / 711;
		display: block;
		margin: 0 auto;
		padding: 10px;
	}

    .large {
		display: block;
    }

	.small {
		display: none;
	}

	.container {
		position: absolute;
		top: 0.25em;
		right: 0.25em;
	}

	:global(.lightDark) {
		color: var(--g555)
	}

	@media (max-width: 950px) { /* width of the large navBar */
		.large {
			display: none;
		}

		.small {
			display: block;
		}
	}
</style>

<nav>
	<a href="/">
		<svg id="logo" viewBox="0 0 774 711" role="img" aria-label="league logo">
			<image href="/badge.png" width="774" height="711" />
			<text x="387" y="558" text-anchor="middle" fill="#fdfdfe" font-size="58" font-weight="bold" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">{seasonYear}</text>
		</svg>
	</a>

	<div class="container">
		<IconButton
			toggle
			bind:pressed={darkTheme}
			onclick={() => switchTheme(darkTheme)}
			class="lightDark"
		>
			<Icon class="material-icons" on>dark_mode</Icon>
			<Icon class="material-icons">light_mode</Icon>
		</IconButton>
	</div>

	<div class="large">
		<NavLarge />
	</div>

	<div class="small">
		<NavSmall />
	</div>

</nav>
