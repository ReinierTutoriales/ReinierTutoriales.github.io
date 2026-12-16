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
    <p>Soy Reinier. Aquí comparto mis proyectos, su código fuente y las versiones que puedes descargar.</p>
    <div class="developer-links">
      <a class="button primary" href="#proyectos">Ver proyectos <i class="arrow-icon" data-dir="down" aria-hidden="true"></i></a>
      <a class="text-link" href="#apoyar"><img class="paypal-mark" src="/icons/paypal.svg" width="18" height="18" alt=""> Apoyar mi trabajo</a>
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

<div class="portfolio-about container">
  <section aria-labelledby="about-title">
    <p class="eyebrow">Sobre mí</p>
    <h2 id="about-title">Cómo trabajo</h2>
    <p>Diseño para el dispositivo donde se va a usar cada app: en la TV, el mando va primero; en Windows, una copia debe mostrar su progreso y permitirte recuperar el trabajo si se interrumpe. En cada ficha explico qué hace el proyecto, qué necesitas para usarlo y dónde revisar el código.</p>
  </section>
  <section class="support-card" id="apoyar" aria-labelledby="support-title">
    <h2 id="support-title">Apoya mi trabajo</h2>
    <p>Si alguna de mis aplicaciones te ha servido, puedes hacer un aporte voluntario por PayPal. Compartir un proyecto o reportar un fallo en GitHub también ayuda.</p>
    <a class="button primary" href="https://www.paypal.com/paypalme/ReinierTutoriales" referrerpolicy="no-referrer"><img class="paypal-mark" src="/icons/paypal.svg" width="18" height="18" alt=""> Apoyar con PayPal <i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a>
  </section>
</div>
