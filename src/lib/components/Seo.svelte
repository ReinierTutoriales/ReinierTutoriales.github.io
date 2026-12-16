<script lang="ts">
  import type { SeoData } from '#lib/seo.server.js';
  import { SITE_ORIGIN, SITE_NAME } from '#lib/site.js';
  let { metadata }: { metadata: SeoData } = $props();
</script>
<svelte:head>
{#if metadata}
  <title>{metadata.title}</title>
  {#if !metadata.indexed}<meta name="robots" content="noindex,follow">{/if}
  <meta name="description" content={metadata.description}>
  <link rel="canonical" href={metadata.canonical}>
  <meta property="og:type" content={metadata.kind}>
  <meta property="og:locale" content="es_ES">
  <meta property="og:site_name" content={SITE_NAME}>
  <meta property="og:title" content={metadata.title}>
  <meta property="og:description" content={metadata.description}>
  <meta property="og:url" content={metadata.canonical}>
  <meta property="og:image" content={`${SITE_ORIGIN}${metadata.socialImage.path}`}>
  <meta property="og:image:width" content={String(metadata.socialImage.width)}>
  <meta property="og:image:height" content={String(metadata.socialImage.height)}>
  <meta property="og:image:alt" content={metadata.socialImage.alt}>
  <meta name="twitter:card" content={metadata.socialImage.width >= 600 ? 'summary_large_image' : 'summary'}>
  <meta name="twitter:title" content={metadata.title}>
  <meta name="twitter:description" content={metadata.description}>
  <meta name="twitter:image" content={`${SITE_ORIGIN}${metadata.socialImage.path}`}>
  <meta name="twitter:image:alt" content={metadata.socialImage.alt}>
  {@html `<script type="application/ld+json">${metadata.jsonLd}</script>`}
{/if}
</svelte:head>
