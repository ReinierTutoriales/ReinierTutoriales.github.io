<script lang="ts">
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import { projects } from '#lib/catalog.js';
  import { siteSections } from '#lib/sections.js';
  import ResourceList from '#lib/components/ResourceList.svelte';
</script>


    <section class="portfolio-intro container" id="inicio" aria-labelledby="hero-title">
      <p class="eyebrow">ReinierTutoriales · Software de código abierto</p>
      <h1 id="hero-title">Aplicaciones para Windows y Android TV.</h1>
      <p>Descarga mis proyectos, consulta sus funciones y accede al código fuente.</p>
    </section>
    <section class="work-section portfolio-products" id="proyectos" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-heading"><div><h2 id="projects-title">Mis proyectos</h2></div><a class="text-link" href="/aplicaciones/">Catálogo completo <i class="arrow-icon" aria-hidden="true"></i></a></div>
        <div class="project-grid">{#each projects.filter(p => p.primary) as project (project.repo)}<ProjectCard {project} />{/each}</div>
      </div>
    </section>
    <section class="guide-teaser container" aria-labelledby="guides-title">
      <div class="section-heading"><div><p class="eyebrow">Explora la web</p><h2 id="guides-title">Guías, sistemas y herramientas.</h2></div><p>Sistemas, aplicaciones y conocimiento técnico, organizados para ir directo a lo que necesitas.</p></div>
      <div class="guide-group-grid">
        {#each siteSections as section (section.path)}
          <a class="guide-group" href={section.path}><span class="eyebrow">{section.label}</span><h3>{section.title}</h3><p>{section.summary}</p><span class="text-link">Ver {section.path === '/guias/' ? 'guías' : section.title.toLowerCase()} <i class="arrow-icon" aria-hidden="true"></i></span></a>
        {/each}
      </div>
    </section>
    <section class="resources-section container" id="recursos" aria-labelledby="resources-title">
      <div class="resource-intro"><p class="eyebrow">Biblioteca técnica</p><h2 id="resources-title">Documentación técnica.</h2><p>Las guías y configuraciones de macOS siguen aquí: OpenCore, conectividad y compatibilidad de hardware.</p><p class="small-note">Cada configuración tiene requisitos propios. Los forks se identifican y conservan su proyecto de origen.</p></div>
      <ResourceList />
    </section>
    <section class="community-section container" id="contacto" aria-labelledby="community-title"><div><p class="eyebrow">Comunidad</p><h2 id="community-title">Código y novedades.</h2><p>Consulta el código en GitHub y sigue las novedades de desarrollo en X.</p></div><div class="community-links"><a href="https://github.com/ReinierTutoriales"><span><span class="social-identity"><i class="ui-icon" data-icon="github" aria-hidden="true"></i> GitHub</span><small>Código, cambios e incidencias</small></span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a><a href="https://x.com/reilaz0"><span><span class="social-identity"><i class="ui-icon" data-icon="x" aria-hidden="true"></i> @reilaz0</span><small>Novedades de desarrollo</small></span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a></div></section>
