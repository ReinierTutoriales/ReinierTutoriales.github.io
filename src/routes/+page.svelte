<script lang="ts">
  import ProjectCatalog from '#lib/components/ProjectCatalog.svelte';
  import { siteSections } from '#lib/sections.js';
  import ResourceList from '#lib/components/ResourceList.svelte';
</script>


    <section class="hero container" id="inicio" aria-labelledby="hero-title">
      <h1 id="hero-title">Software para tus dispositivos.<span class="hero-brand">ReinierTutoriales</span></h1>
      <div class="hero-bottom"><p>Aplicaciones de código abierto para Windows y Android TV. Descubre mis proyectos, sus descargas y documentación.</p><div class="hero-actions"><a class="button primary" href="#proyectos">Explorar proyectos <i class="arrow-icon" data-dir="down" aria-hidden="true"></i></a><a class="button secondary" href="/guias/">Ver guías <i class="arrow-icon" aria-hidden="true"></i></a></div></div>
      <div class="hero-foot"><span>Desarrollo y documentación</span><span class="platforms"><span>Windows</span><span>Android TV</span><span>macOS</span></span></div>
    </section>
    <section class="work-section" id="proyectos" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">Proyectos principales</p><h2 id="projects-title">Cuatro proyectos, dos plataformas.</h2></div><p>Reproducción, navegación y transferencias de archivos.</p></div>
        <ProjectCatalog primaryOnly />
        <p class="section-note">Las funciones y la disponibilidad dependen de cada proyecto. Consulta su README y sus publicaciones antes de instalar.</p>
        <a class="text-link" href="/aplicaciones/">Ver todos los proyectos <i class="arrow-icon" aria-hidden="true"></i></a>
      </div>
    </section>
    <section class="guide-teaser container" aria-labelledby="guides-title">
      <div class="section-heading"><div><p class="eyebrow">Explora la web</p><h2 id="guides-title">Cada recurso, en su lugar.</h2></div><p>Sistemas, aplicaciones y conocimiento técnico, organizados para ir directo a lo que necesitas.</p></div>
      <div class="guide-group-grid">
        {#each siteSections as section (section.path)}
          <a class="guide-group" href={section.path}><span class="eyebrow">{section.label}</span><h3>{section.title}</h3><p>{section.summary}</p><span class="text-link">Ver {section.path === '/guias/' ? 'guías' : section.title.toLowerCase()} <i class="arrow-icon" aria-hidden="true"></i></span></a>
        {/each}
      </div>
    </section>
    <section class="resources-section container" id="recursos" aria-labelledby="resources-title">
      <div class="resource-intro"><p class="eyebrow">Biblioteca técnica</p><h2 id="resources-title">Conocer el sistema.<br>Documentar el camino.</h2><p>Las guías y configuraciones de macOS siguen aquí: OpenCore, conectividad y compatibilidad de hardware.</p><p class="small-note">Cada configuración tiene requisitos propios. Los forks se identifican y conservan su proyecto de origen.</p></div>
      <ResourceList />
    </section>
    <section class="approach-section" id="enfoque" aria-labelledby="approach-title">
      <div class="container"><p class="eyebrow">Enfoque</p><div class="approach-heading"><h2 id="approach-title">Claridad en la interfaz.<br>Control en el sistema.</h2><p>Herramientas que resuelven tareas concretas, con su funcionamiento y sus límites documentados.</p></div>
        <div class="principles" id="areas"><article><span class="principle-number">01</span><h3>Utilidad concreta</h3><p>Copiar archivos, gestionar descargas o navegar desde el televisor. Cada proyecto parte de una tarea reconocible.</p></article><article><span class="principle-number">02</span><h3>Atención a los recursos</h3><p>Interfaces nativas, WebView y motores de sistema elegidos según el dispositivo y el trabajo que deben realizar.</p></article><article><span class="principle-number">03</span><h3>Trabajo verificable</h3><p>Repositorios públicos para consultar el código, los cambios, las instrucciones y las limitaciones conocidas.</p></article></div>
      </div>
    </section>
    <section class="community-section container" id="contacto" aria-labelledby="community-title"><div><p class="eyebrow">Comunidad</p><h2 id="community-title">El trabajo continúa<br>en comunidad.</h2><p>Consulta el código, sigue los tutoriales o participa en la conversación.</p></div><div class="community-links"><a href="https://github.com/ReinierTutoriales"><span>GitHub<small>Código, cambios e incidencias</small></span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a><a href="https://youtube.com/c/ReinierTutoriales"><span>YouTube<small>Tutoriales y demostraciones</small></span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a><a href="https://x.com/reilaz0"><span>X · @reilaz0<small>Novedades de desarrollo</small></span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a><a href="https://t.me/ReinierTutoriales"><span>Telegram<small>Conversación y novedades</small></span><i class="arrow-icon" data-dir="external" aria-hidden="true"></i></a></div></section>
