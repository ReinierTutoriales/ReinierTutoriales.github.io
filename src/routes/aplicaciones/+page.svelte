<script lang="ts">
  import { projects } from '#lib/catalog.js';
  import ProjectCard from '#lib/components/ProjectCard.svelte';
</script>
<section class="container library-hero"><h1>Proyectos</h1><p class="library-lead">Software para Windows y Android TV.</p><a class="text-link" href="/">Volver al portfolio <i class="arrow-icon" aria-hidden="true"></i></a></section>
<section class="container library-body" aria-label="Proyectos seleccionados"><div class="project-grid">{#each projects.filter(p => p.primary) as project (project.repo)}<ProjectCard {project}/>{/each}</div></section>
