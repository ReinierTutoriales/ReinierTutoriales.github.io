import { systems } from './sections.js';
import { projectDetails } from './project-details.server.js';
import { projectEditorial } from './project-editorial.server.js';
import { projects } from './catalog.js';
import { repositoryUrl } from './project-links.js';
import type { ProjectRepo } from './project-paths.js';
import { guides, guidePath } from './guide-catalog.js';
import { SITE_ORIGIN, SITE_NAME } from './site.js';
export { SITE_ORIGIN, SITE_NAME } from './site.js';
export type Crumb = { name: string; path: string };
export type SeoPage = { path: string; title: string; description: string; label: string; parent?: Crumb; modifiedAt?: string; repo?: ProjectRepo };
const portfolioRepos = new Set(projects.filter(project => project.primary).map(project => project.repo));
const systemTitles: Record<string, string> = { windows:'Windows: copia de archivos y descargas', macos:'macOS: OpenCore, Wi-Fi y USB', linux:'Herramientas de configuración para Linux', 'android-tv':'Aplicaciones para Android TV y Google TV' };
export const publicPages: SeoPage[] = [
  { path:'/', label:'Inicio', title:'ReinierTutoriales | Software para Android TV y Windows', description:'Soy Reinier, desarrollador independiente. Conoce VireoFlux TV, el navegador VireoLumaTV y mis herramientas de copia de archivos para Windows.', modifiedAt:'2026-12-15' },
  { path:'/sistemas/', label:'Sistemas', title:'Windows, macOS, Linux y Android TV | ReinierTutoriales', description:'Encuentra aplicaciones, herramientas y documentación por sistema: Windows, macOS, Linux y Android TV. Consulta requisitos y proyectos originales.' },
  { path:'/aplicaciones/', label:'Aplicaciones', title:'Aplicaciones para Windows y Android TV | ReinierTutoriales', description:'VireoFlux TV, VelocityCopy, VireoLumaTV y RepartoCopier: proyectos de software para Windows y Android TV, con documentación y código fuente.' },
  { path:'/herramientas/', label:'Herramientas', title:'Herramientas para OpenCore, plist y USB | ReinierTutoriales', description:'Conoce ProperTree, OCAuxiliaryTools y WinDiskWriter: para qué sirven, qué sistemas admiten y dónde consultar sus requisitos en los proyectos oficiales.' },
  { path:'/guias/', label:'Guías', title:'Guías de Windows, macOS y OpenCore | ReinierTutoriales', description:'Sigue guías de descargas reanudables en Windows y mapeo USB para macOS. Consulta requisitos, pasos, solución de problemas y documentación de OpenCore.' },
  ...guides.map(guide => ({path:guidePath(guide.slug), label:guide.label, title:`${guide.seoTitle} | ReinierTutoriales`, description:guide.description,modifiedAt:guide.modifiedAt,parent:{name:'Guías',path:'/guias/'}})),
  ...systems.map(system => ({path:`/sistemas/${system.slug}/`,label:system.name,title:`${systemTitles[system.slug]} | ReinierTutoriales`,description:system.description,parent:{name:'Sistemas',path:'/sistemas/'}})),
  ...Object.entries(projectDetails).map(([key, project]) => {
    const repo = key as ProjectRepo;
    const isPortfolio = portfolioRepos.has(repo);
    return {path:`/aplicaciones/${project.slug}/`,repo,label:project.title.split(':')[0],title:`${project.seoTitle} | ReinierTutoriales`,description:project.description,
      ...(isPortfolio ? {modifiedAt:projectEditorial[repo].reviewedAt} : {parent:{name:'Aplicaciones',path:'/aplicaciones/'}})};
  })
];
export const portfolioPages = publicPages.filter(page => page.path === '/' || (page.repo && portfolioRepos.has(page.repo)));
export function pageMetadata(path: string) {
  const page = publicPages.find(page => page.path === path);
  if (!page) throw new Error(`SEO sin configurar: ${path}`);
  const crumbs: Crumb[] = [{name:'Inicio',path:'/'}];
  if (page.parent) crumbs.push(page.parent);
  if (path !== '/') crumbs.push({name:page.label,path});
  return {...page, canonical:SITE_ORIGIN+path, crumbs};
}
export function structuredData(path: string) {
  const page = pageMetadata(path);
  const project = page.repo && portfolioRepos.has(page.repo) ? projects.find(project => project.repo === page.repo) : undefined;
  const release = page.repo && project ? projectEditorial[page.repo].release : null;
  const authorId = SITE_ORIGIN+'/#author';
  const graph: Record<string,unknown>[] = [
    {'@type':'WebSite','@id':SITE_ORIGIN+'/#website',url:SITE_ORIGIN+'/',name:SITE_NAME,inLanguage:'es',publisher:{'@id':SITE_ORIGIN+'/#author'}},
    {'@type':'Person','@id':SITE_ORIGIN+'/#author',name:SITE_NAME,url:SITE_ORIGIN+'/',sameAs:['https://github.com/ReinierTutoriales','https://x.com/reilaz0']},
    {'@type':'WebPage','@id':page.canonical+'#webpage',url:page.canonical,name:page.title,description:page.description,inLanguage:'es',isPartOf:{'@id':SITE_ORIGIN+'/#website'},
      ...(page.modifiedAt && {dateModified:page.modifiedAt}),
      ...(path === '/' ? {mainEntity:{'@id':authorId}} : project ? {mainEntity:{'@id':page.canonical+'#software'}} : {})}
  ];
  if (project) {
    graph.push({'@type':'SoftwareApplication','@id':page.canonical+'#software',name:project.name,url:page.canonical,description:page.description,inLanguage:'es',
      author:{'@id':authorId},isAccessibleForFree:true,codeRepository:repositoryUrl(project.repo),
      operatingSystem:project.platform,applicationCategory:project.category === 'android' ? 'EntertainmentApplication' : 'UtilitiesApplication',
      ...(release && {softwareVersion:release.tag.replace(/^v/, ''), releaseNotes:release.url})});
  }
  const guide = guides.find(guide => guidePath(guide.slug) === path);
  if (guide) {
    graph.push({'@type':'Article', '@id':page.canonical+'#article', headline:guide.title, description:guide.description, inLanguage:'es', articleSection:'Guías', datePublished:guide.publishedAt, dateModified:guide.modifiedAt, author:{'@id':SITE_ORIGIN+'/#author'}, mainEntityOfPage:{'@id':page.canonical+'#webpage'}});
  }
  if(path!=='/') graph.push({'@type':'BreadcrumbList','@id':page.canonical+'#breadcrumb',itemListElement:page.crumbs.map((crumb,index)=>({'@type':'ListItem',position:index+1,name:crumb.name,item:SITE_ORIGIN+crumb.path}))});
  return {'@context':'https://schema.org','@graph':graph};
}
export const safeJsonLd = (value: unknown) => JSON.stringify(value).replace(/</g,'\\u003c');


export function createSeo(path: string) {
  if (!publicPages.some(page => page.path === path)) return null;
  const page = pageMetadata(path);
  const brand = page.repo && portfolioRepos.has(page.repo) ? projects.find(project => project.repo === page.repo) : undefined;
  const socialImage = brand ? {path:brand.logo, width:brand.logoWidth, height:brand.logoHeight, alt:`Logo de ${brand.name}`} : {path:'/imagenes/og-logo.png',width:512,height:512,alt:'Logo de ReinierTutoriales'};
  return { ...page, socialImage, indexed: portfolioPages.some(page => page.path === path), kind: guides.some(guide => guidePath(guide.slug) === path) ? 'article' : 'website', jsonLd: safeJsonLd(structuredData(path)) };
}
export type SeoData = ReturnType<typeof createSeo>;
