<script lang="ts">
	import './layout.css';
	import { env as publicEnv } from '$env/dynamic/public';
	import { APP_DESCRIPTION, APP_KEYWORDS, APP_TITLE } from '$lib/constants';
	import { SvelteTheme } from 'svelte-themes';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" />
	<title>{APP_TITLE}</title>
	<meta name="description" content={APP_DESCRIPTION} />
	<meta name="keywords" content={APP_KEYWORDS.join(', ')} />

	<meta property="og:type" content="website" />
	<meta property="og:url" content="{publicEnv.PUBLIC_APP_URL}/" />
	<meta property="og:title" content={APP_TITLE} />
	<meta property="og:description" content={APP_DESCRIPTION} />
	<meta property="og:image" content="{publicEnv.PUBLIC_APP_URL}/og-image.png" />

	<meta property="twitter:card" content="summary_large_image" />
	<meta property="twitter:url" content="{publicEnv.PUBLIC_APP_URL}/" />
	<meta property="twitter:title" content={APP_TITLE} />
	<meta property="twitter:description" content={APP_DESCRIPTION} />
	<meta property="twitter:image" content="{publicEnv.PUBLIC_APP_URL}/og-image.png" />
</svelte:head>

<SvelteTheme enableSystem defaultTheme="system" attribute="class" enableColorScheme>
	{@render children()}
</SvelteTheme>
