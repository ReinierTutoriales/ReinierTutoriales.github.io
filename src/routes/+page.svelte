<script lang="ts">
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import { projects } from '#lib/catalog.js';
</script>

<section class="portfolio-intro container" id="inicio" aria-labelledby="hero-title">
  <div class="developer-intro">
    <p class="eyebrow">Desarrollador independiente · Código abierto</p>
    <h1 id="hero-title">ReinierTutoriales</h1>
    <p>Desarrollo software para Windows y Android TV, con especial atención al rendimiento, la seguridad y la simplicidad.</p>
    <div class="developer-links">
      <a class="text-link" href="https://github.com/ReinierTutoriales"><i class="ui-icon" data-icon="github" aria-hidden="true"></i> GitHub <i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a>
      <a class="text-link" href="https://x.com/reilaz0"><i class="ui-icon" data-icon="x" aria-hidden="true"></i> @reilaz0 <i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a>
    </div>
  </div>
  <aside class="developer-stack" aria-label="Áreas de desarrollo">
    <p class="eyebrow">Áreas de desarrollo</p>
    <p>Software de escritorio · Multimedia · Motores nativos</p>
    <p class="stack">C++ · C# · Kotlin · Rust</p>
  </aside>
</section>

<section class="portfolio-products container" id="proyectos" aria-labelledby="projects-title">
  <div class="section-heading">
    <div><p class="eyebrow">Trabajo seleccionado</p><h2 id="projects-title">Proyectos</h2></div>
    <a class="text-link" href="/aplicaciones/">Todos los proyectos <i class="arrow-icon" aria-hidden="true"></i></a>
  </div>
  <div class="project-grid">
    {#each projects.filter(p => p.primary) as project (project.repo)}
      <ProjectCard {project} />
    {/each}
  </div>
</section>

<section class="developer-resources container" id="recursos" aria-labelledby="resources-title">
  <h2 id="resources-title">Documentación y recursos</h2>
  <p>Notas técnicas, configuraciones y herramientas de desarrollo.</p>
  <div class="developer-links">
    <a class="text-link" href="/guias/">Guías técnicas <i class="arrow-icon" aria-hidden="true"></i></a>
    <a class="text-link" href="/sistemas/">Sistemas <i class="arrow-icon" aria-hidden="true"></i></a>
    <a class="text-link" href="/herramientas/">Herramientas <i class="arrow-icon" aria-hidden="true"></i></a>
  </div>
</section>
