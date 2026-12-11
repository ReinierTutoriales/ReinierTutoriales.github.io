<script lang="ts">
  import { projectPath } from '#lib/project-links.js';
  import type { Project } from '#lib/catalog.js';
  let { project, hidden = false }: { project: Project; hidden?: boolean } = $props();
</script>

<article class="project" data-category={project.category} {hidden}>
  <div class="project-body">
    <div class="project-meta"><span class="platform-identity"><i class="ui-icon" data-icon={project.category === 'windows' ? 'windows' : 'tv'} aria-hidden="true"></i>{project.platform}</span><span class="kind">{project.kind}</span></div>
    <h3>{project.name}</h3>
    <p class="project-summary">{project.summary}</p>
    <p class="project-detail">{project.detail}</p>
    <p class="stack">{project.stack}</p>
    <a class="project-link" href={projectPath(project.repo)}>Ver proyecto <span class="sr-only">{project.name}</span><i class="arrow-icon" aria-hidden="true"></i></a>
  </div>
</article>
