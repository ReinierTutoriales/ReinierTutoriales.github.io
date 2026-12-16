<script lang="ts">
  import { repositoryUrl, projectPath } from '#lib/project-links.js';
  import type { Project } from '#lib/catalog.js';
  import type { Editorial } from '#lib/project-editorial.server.js';

  let { project, hidden = false, release = null, featured = false, showcase = false }: {
    project: Project;
    hidden?: boolean;
    release?: Editorial['release'];
    featured?: boolean;
    showcase?: boolean;
  } = $props();
</script>

<article class="project" data-category={project.category} data-featured={featured ? 'true' : undefined} {hidden}>
  {#if featured}
    <div class="featured-art"><img src={project.logo} alt="" width={project.logoWidth} height={project.logoHeight} decoding="async"></div>
  {/if}
  <div class="project-body">
    <div class="project-meta">
      <span class="platform-identity"><i class="ui-icon" data-icon={project.category === 'windows' ? 'windows' : 'tv'} aria-hidden="true"></i>{project.platform}</span>
      {#if release}<span class="release-tag">{release.tag}{release.prerelease ? ' · preliminar' : ''}</span>{/if}
    </div>
    <div class="product-brand" class:wordmark={project.category === 'android' && project.primary && !featured}>
      {#if project.logo && !featured}
        <img src={project.logo} alt="" width={project.logoWidth} height={project.logoHeight} loading={showcase ? 'lazy' : undefined} decoding="async">
      {/if}
      <h3><a href={projectPath(project.repo)}>{project.name}</a></h3>
    </div>
    <p class="project-summary">{project.summary}</p>
    <p class="project-detail">{project.detail}</p>
    {#if showcase && project.repo === 'VelocityCopy'}
      <figure class="project-preview">
        <img src="/media/velocitycopy-transfer.webp" alt="Ventana de VelocityCopy con cola, progreso y gráfica de velocidad" width="642" height="443" loading="lazy" decoding="async">
        <figcaption>Vista detallada de una transferencia.</figcaption>
      </figure>
    {/if}
    <p class="stack">{project.stack} · {project.kind}</p>
    {#if project.primary}
      <div class="product-actions">
        {#if showcase}<a class={featured ? 'button primary' : 'text-link'} href={projectPath(project.repo)}>Ver ficha <span class="sr-only">de {project.name}</span></a>{/if}
        <a class="text-link" href={release?.url ?? repositoryUrl(project.repo) + '/releases/latest'}>{release ? 'Descargar' : 'Descargas'} <span class="sr-only">{project.name}</span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a>
        <a class="text-link" href={repositoryUrl(project.repo)}><i class="ui-icon" data-icon="github" aria-hidden="true"></i> Código <span class="sr-only">de {project.name}</span></a>
      </div>
    {:else}
      <a class="project-link" href={projectPath(project.repo)}>Ver proyecto <span class="sr-only">{project.name}</span><i class="arrow-icon" aria-hidden="true"></i></a>
    {/if}
  </div>
</article>
