<script lang="ts">
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<section class="portfolio-intro container" id="inicio" aria-labelledby="hero-title">
  <div class="developer-intro">
    <p class="eyebrow">Desarrollador independiente · Código abierto</p>
    <h1 id="hero-title">ReinierTutoriales</h1>
    <p class="portfolio-lead">Desarrollo aplicaciones para Android TV y Windows.</p>
    <p>Me concentro en dos cosas: que una app se pueda manejar bien desde el sofá y que las transferencias de archivos en Windows se puedan seguir, pausar y recuperar.</p>
    <div class="developer-links">
      <a class="button primary" href="#proyectos">Ver proyectos <i class="arrow-icon" data-dir="down" aria-hidden="true"></i></a>
      <a class="text-link" href="https://github.com/ReinierTutoriales"><i class="ui-icon" data-icon="github" aria-hidden="true"></i> GitHub <i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a>
      <a class="text-link" href="https://x.com/reilaz0"><i class="ui-icon" data-icon="x" aria-hidden="true"></i> @reilaz0 <i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a>
    </div>
  </div>
</section>

<section class="portfolio-products container" id="proyectos" aria-labelledby="projects-title">
  <div class="section-heading">
    <h2 id="projects-title">Proyectos para TV y Windows</h2>
  </div>
  <div class="project-grid">
    {#each data.portfolio as { project, release } (project.repo)}
      <ProjectCard {project} {release} featured={project.repo === 'VireoFlux-TV'} showcase />
    {/each}
  </div>
</section>
