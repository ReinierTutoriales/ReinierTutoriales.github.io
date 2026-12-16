<script lang="ts">
  import { repositoryUrl, projectPath } from '#lib/project-links.js';
  import type { Project } from '#lib/catalog.js';
  let { project, hidden = false }: { project: Project; hidden?: boolean } = $props();
</script>

<article class="project" data-category={project.category} {hidden}>
  <div class="project-body">
    <div class="project-meta"><span class="platform-identity"><i class="ui-icon" data-icon={project.category === 'windows' ? 'windows' : 'tv'} aria-hidden="true"></i>{project.platform}</span></div>
    <div class="product-brand" class:wordmark={project.category === 'android' && project.primary}>{#if project.logo}<img src={project.logo} alt="" width={project.repo === 'VireoFlux-TV' ? 896 : project.repo === 'VireoLumaTV-browser' ? 1024 : 64} height={project.repo === 'VireoFlux-TV' ? 547 : project.repo === 'VireoLumaTV-browser' ? 441 : 64} decoding="async">{/if}<h3><a href={projectPath(project.repo)}>{project.name}</a></h3></div>
    <p class="project-summary">{project.summary}</p>
    <p class="project-detail">{project.detail}</p>
    <p class="stack">{project.stack} · {project.kind}</p>
    {#if project.primary}
      <div class="product-actions"><a class="text-link" href={repositoryUrl(project.repo)}><i class="ui-icon" data-icon="github" aria-hidden="true"></i> Repositorio <span class="sr-only">{project.name}</span></a><a class="text-link" href={repositoryUrl(project.repo) + '/releases/latest'}>Descargas <span class="sr-only">{project.name}</span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a></div>
    {:else}
      <a class="project-link" href={projectPath(project.repo)}>Ver proyecto <span class="sr-only">{project.name}</span><i class="arrow-icon" aria-hidden="true"></i></a>
    {/if}
  </div>
</article>
