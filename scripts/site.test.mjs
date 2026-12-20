import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';

const catalog = JSON.parse(await readFile('src/lib/data/projects.json', 'utf8'));
const html = await readFile('build/index.html', 'utf8');

test('el HTML prerenderizado contiene el catálogo sin ejecutar JavaScript', async () => {
  const guidePage = await readFile('build/guias/index.html','utf8');
  for (const p of catalog.resources) {
    const path = p.repo.startsWith('Mapear-puertos-USB-') ? '/guias/mapear-usb-desde-windows/' : `https://github.com/ReinierTutoriales/${p.repo}`;
    assert.ok(guidePage.includes(`href="${path}"`),p.repo);
  }
  assert.ok(html.includes('Desarrollador independiente'));
  assert.ok(html.includes('<h1 id="hero-title">ReinierTutoriales</h1>'));
  for (const p of catalog.projects.filter(p => p.primary)) {
    assert.ok(html.includes(p.name), p.name);
    assert.ok(html.includes('src="'+p.logo+'"'),p.repo);
    assert.ok(html.includes('href="https://github.com/ReinierTutoriales/'+p.repo+'"'),p.repo);
    await access('build'+p.logo);
    if (p.repo === 'VireoLumaTV-browser') {
      assert.equal(p.logo, '/brand/vireoluma-wordmark.webp');
      const webp = await readFile('build'+p.logo);
      assert.equal(webp.toString('ascii', 8, 12), 'WEBP');
      assert.deepEqual([p.logoWidth,p.logoHeight],[1024,441]);
      assert.ok(webp.length < 100 * 1024);
    }
  }
  assert.ok(html.includes('https://x.com/reilaz0'));
  assert.ok(html.includes('data-icon="x"'));
  assert.doesNotMatch(html, /href="\/(?:guias|sistemas|herramientas)\//);
  assert.ok(html.includes('data-icon="github"'));
  assert.ok(html.includes('data-icon="windows"'));
  assert.ok(html.includes('data-icon="tv"'));
  for (const icon of ['x','github','windows','tv','right','external','down','up']) await access(`build/icons/${icon}.svg`);
  assert.doesNotMatch(html, /href="https:\/\/(?:www\.)?(?:youtube\.com|twitter\.com|t\.me|discord\.gg)\//i);
  assert.ok(html.includes('href="/aplicaciones/vireoflux-tv/"'));
  assert.ok(html.includes('href="/aplicaciones/velocitycopy/"'));
  assert.equal((html.match(/data-category=/g) || []).length, catalog.projects.filter(p => p.primary).length);
  assert.doesNotMatch(html, /<article[^>]*\bhidden(?:[\s=>])/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.ok(html.includes('lang="es"'));
});
test('catálogo sin duplicados, clasificado y con un proyecto principal', () => {
  const repos = [...catalog.projects, ...catalog.resources].map(p => p.repo);
  assert.equal(new Set(repos).size, repos.length);
  assert.ok(repos.every(repo => /^[a-zA-Z0-9_.-]+$/.test(repo)));
  assert.deepEqual(catalog.projects.filter(p => p.primary).map(p => p.repo), ['VireoFlux-TV','VelocityCopy','VireoLumaTV-browser','disk-duplicator']);
  assert.ok(catalog.projects.every(p => ['windows','android'].includes(p.category) && p.summary && p.detail));
});
test('enlaces internos y activos prerenderizados existen', async () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const path = match[1];
    if (path.startsWith('#')) assert.ok(ids.includes(path.slice(1)), path);
    else if (!path.startsWith('https:')) {
      const local = new URL(path, 'https://reiniertutoriales.com/');
      if (local.hash && local.pathname === '/') assert.ok(ids.includes(local.hash.slice(1)), path);
      if (local.pathname !== '/') await access(resolve('build', local.pathname.replace(/^\//,'')));
    }
  }
  for (const path of ['build/404.html','build/robots.txt','build/sitemap.xml','build/.nojekyll']) await access(path);
  assert.equal(await readFile('build/404.html','utf8'), await readFile('build/not-found/index.html','utf8'));
  assert.ok((await readFile('build/404.html','utf8')).includes('noindex'));
});
test('CSP permite por hash los scripts de arranque y prohíbe scripts arbitrarios', () => {
  const csp = html.match(/http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
  assert.ok(csp, 'Falta la CSP');
  assert.ok(!csp.includes('unsafe-inline') && !csp.includes('unsafe-eval'));
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (match[1].includes('src=') || match[1].includes('application/ld+json') || !match[2].trim()) continue;
    const hash = createHash('sha256').update(match[2]).digest('base64');
    assert.ok(csp.includes(hash), 'El arranque de SvelteKit quedaría bloqueado por la CSP');
  }
});
test('el bundle publicado se mantiene acotado y sin fuentes externas', async () => {
  let bytes = 0;
  async function walk(path) {
    for (const entry of await readdir(path, {withFileTypes:true})) {
      const name = `${path}/${entry.name}`;
      if (entry.isDirectory()) await walk(name);
      else if (/\.(js|css)$/.test(name)) bytes += (await readFile(name)).length;
    }
  }
  await walk('build/_app');
  assert.ok(bytes < 200 * 1024, `JS + CSS: ${bytes} bytes`);
  assert.doesNotMatch(html, /fonts\.googleapis|fonts\.gstatic/);
});

test('las rutas históricas conservan HTML y quedan fuera del sitemap', async () => {
  const paths = ['sistemas','aplicaciones','herramientas','guias','sistemas/windows','sistemas/macos','sistemas/linux','sistemas/android-tv'];
  const sitemap = await readFile('build/sitemap.xml','utf8');
  for (const path of paths) {
    const page = await readFile(`build/${path}/index.html`,'utf8');
    assert.equal((page.match(/<h1\b/g) || []).length,1,path);
    assert.ok(!sitemap.includes(`<loc>https://reiniertutoriales.com/${path}/</loc>`),path);
    assert.match(page, /<meta name="robots" content="noindex,follow"/,path);
    assert.doesNotMatch(page,/\/threads\/|\/forums\//);
    assert.ok(page.includes('src="/theme.js"'));
  }
});

test('el tema arranca antes del contenido y tolera almacenamiento bloqueado', async () => {
  const vm = await import('node:vm');
  const listeners = new Map();
  const root = {dataset:{}};
  const context = {
    document:{documentElement:root,querySelector:()=>null,querySelectorAll:()=>[]},
    window:{
      matchMedia:()=>({matches:true,addEventListener(){}}),
      localStorage:{getItem(){throw new Error('Storage denied');},setItem(){throw new Error('Storage denied');}},
      addEventListener:(event,handler)=>listeners.set(event,handler)
    }
  };
  vm.runInNewContext(await readFile('static/theme.js','utf8'),context);
  assert.equal(root.dataset.theme,'dark');
  listeners.get('rt-theme-change')({detail:'light'});
  assert.equal(root.dataset.theme,'light');
  listeners.get('rt-theme-change')({detail:'invalid'});
  assert.equal(root.dataset.theme,'light');
  for (const stored of ['system', null, 'invalid', 'light', 'dark']) {
    context.window.localStorage.getItem = () => stored;
    vm.runInNewContext(await readFile('static/theme.js','utf8'),context);
    assert.equal(root.dataset.theme, stored === 'light' ? 'light' : 'dark');
  }
  const template = await readFile('src/app.html','utf8');
  assert.ok(template.indexOf('/theme.js') < template.indexOf('%sveltekit.head%'));
});

test('las paletas mantienen contraste de texto de al menos 4.5:1', async () => {
  const css = await readFile('src/app.css','utf8');
  const extract = block => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]+)/gi)].map(m => [m[1],m[2]]));
  const light = extract(css.match(/:root\s*\{([^}]+)\}/)[1]);
  const dark = {...light,...extract(css.match(/:root\[data-theme="dark"\]\s*\{([^}]+)\}/)[1])};
  function luminance(hex) {
    const full = hex.length === 4 ? '#' + [...hex.slice(1)].map(c => c+c).join('') : hex;
    const rgb = full.slice(1).match(/../g).map(c => parseInt(c,16)/255).map(c => c<=0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4);
    return rgb[0]*0.2126 + rgb[1]*0.7152 + rgb[2]*0.0722;
  }
  for (const [name,palette] of [['claro',light],['oscuro',dark]]) {
    for (const [fg,bg] of [['ink','paper'],['muted','paper'],['muted','soft'],['green','paper'],['button-ink','button'],['selected-ink','selected']]) {
      const values=[luminance(palette[fg]),luminance(palette[bg])].sort((a,b)=>b-a);
      const ratio=(values[0]+0.05)/(values[1]+0.05);
      assert.ok(ratio>=4.5,`${name}: ${fg}/${bg} = ${ratio.toFixed(2)}`);
    }
  }
});

test('SEO completo y único en las cinco páginas del portfolio', async () => {
  const sitemap = await readFile('build/sitemap.xml','utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(urls.length,5);
  assert.ok(urls.every(url => new URL(url).origin === 'https://reiniertutoriales.com'));
  assert.ok((await readFile('build/robots.txt','utf8')).includes('Sitemap: https://reiniertutoriales.com/sitemap.xml'));
  assert.doesNotMatch(sitemap, /reiniertutoriales\.github\.io/i);
  const titles = new Set(); const descriptions = new Set();
  for (const url of urls) {
    const path = new URL(url).pathname;
    const page = await readFile(resolve('build',path.slice(1),'index.html'),'utf8');
    const head = page.match(/<head>([\s\S]*?)<\/head>/)[1];
    const title = head.match(/<title>([^<]+)<\/title>/)[1];
    const description = head.match(/name="description" content="([^"]+)"/)[1];
    assert.equal((head.match(/<title>/g)||[]).length,1,url);
    assert.equal((head.match(/rel="canonical"/g)||[]).length,1,url);
    assert.ok(head.includes(`rel="canonical" href="${url}"`),url);
    assert.ok(head.includes(`property="og:url" content="${url}"`),url);
    const image = head.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert.ok(image?.startsWith('https://reiniertutoriales.com/'),url);
    assert.ok(head.includes(`name="twitter:image" content="${image}"`),url);
    await access(resolve('build',new URL(image).pathname.slice(1)));
    const brand = catalog.projects.find(project => project.primary && page.includes(`src="${project.logo}"`));
    if (path !== '/') assert.equal(new URL(image).pathname,brand?.logo,url);
    assert.doesNotMatch(head, /reiniertutoriales\.github\.io/i);
    assert.ok(description.length>70,url);
    assert.ok(!titles.has(title),`Título duplicado: ${url}`);titles.add(title);
    assert.ok(!descriptions.has(description),`Descripción duplicada: ${url}`);descriptions.add(description);
    assert.doesNotMatch(head,/noindex/);
    const json = head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    const graph = JSON.parse(json)['@graph'];
    assert.ok(graph.find(node=>node['@type']==='WebSite'));
    assert.equal(graph.find(node=>node['@type']==='WebPage').url,url);
    if (path === '/') assert.equal(graph.find(node=>node['@type']==='WebPage').mainEntity['@id'], 'https://reiniertutoriales.com/#author');
    if(path!=='/') {
      const crumbs = graph.find(node=>node['@type']==='BreadcrumbList').itemListElement;
      assert.equal(crumbs.at(-1).item,url);
      assert.ok(page.includes('aria-label="Ruta de navegación"'));
    }
    assert.doesNotMatch(json,/aggregateRating|"offers"|FAQPage|SearchAction/);
  }
});


test('cabecera minimalista y destinos internos válidos en todas las páginas públicas', async () => {
  const sitemap = await readFile('build/sitemap.xml','utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  for (const url of urls) {
    const path = new URL(url).pathname;
    const page = await readFile(resolve('build',path.slice(1),'index.html'),'utf8');
    assert.ok(page.includes('aria-label="ReinierTutoriales, inicio"'),url);
    assert.doesNotMatch(page, /class="mobile-menu"|class="desktop-nav"/);
    const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size,ids.length,url);
    for (const [,href] of page.matchAll(/\bhref="([^"]+)"/g)) {
      if (!href.startsWith('/') && !href.startsWith('#')) continue;
      const target = new URL(href,url);
      const isPage = target.pathname.endsWith('/');
      const file = resolve('build',target.pathname.slice(1),...(isPage ? ['index.html'] : []));
      await access(file);
      if (target.hash) {
        const targetHtml = target.pathname === path ? page : await readFile(file,'utf8');
        assert.ok(targetHtml.includes(`id="${target.hash.slice(1)}"`),`${url} → ${href}`);
      }
    }
  }
});

test('guías históricas y fichas ofrecen contenido útil sin JavaScript', async () => {
  const applications = await readFile('build/aplicaciones/index.html','utf8');
  assert.ok(applications.includes('Proyectos seleccionados'));
  assert.equal((applications.match(/data-category=/g)||[]).length,4);
  for (const slug of ['vireoflux-tv','velocitycopy','repartocopier','nf-dns-vpn','vireolumatv','w11downloaderpro','colorfix']) {
    const page = await readFile(`build/aplicaciones/${slug}/index.html`,'utf8');
    for (const text of ['Requisitos','Cómo empezar','Compatibilidad y alcance','Descargas y documentación','README revisado']) assert.ok(page.includes(text),`${slug}: ${text}`);
    assert.match(page, /<time datetime="\d{4}-\d{2}-\d{2}"/);
  }
  for (const slug of ['mapear-usb-desde-windows','descargas-reanudables-w11downloaderpro']) {
    const page = await readFile(`build/guias/${slug}/index.html`,'utf8');
    for (const text of ['En esta guía','Antes de empezar','Resolver problemas','Fuentes y documentación']) assert.ok(page.includes(text),`${slug}: ${text}`);
    assert.ok(page.length>10000);
  }
});

test('cada página limita el JavaScript inicial a 112 KiB', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { stdout } = await promisify(execFile)(process.execPath,['scripts/asset-sizes.mjs']);
  const report = JSON.parse(stdout);
  assert.equal(report.pages.length,5);
  for (const page of report.pages) {
    assert.ok(page.preloaded_js_bytes > 0,page.path);
    assert.ok(page.preloaded_js_bytes <= 112*1024,`${page.path}: ${page.preloaded_js_bytes} bytes de JS inicial`);
  }
});

test('las fechas de última modificación del sitemap coinciden con el contenido', async () => {
  const sitemap = await readFile('build/sitemap.xml', 'utf8');
  for (const [,entry] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = entry.match(/<loc>([^<]+)<\/loc>/)[1];
    const path = new URL(url).pathname;
    const page = await readFile(resolve('build', path.slice(1), 'index.html'), 'utf8');
    const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    assert.ok(!graph.some(node => node['@type'] === 'Article'),url);
    const date = graph.find(node => node['@type'] === 'WebPage')?.dateModified;
    assert.match(date ?? '', /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(entry.includes(`<lastmod>${date}</lastmod>`),url);
    if (path !== '/') assert.ok(page.includes(`datetime="${date}"`),url);
  }
  for (const slug of ['mapear-usb-desde-windows','descargas-reanudables-w11downloaderpro']) {
    const page = await readFile(`build/guias/${slug}/index.html`,'utf8');
    const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const article = graph.find(node => node['@type'] === 'Article');
    assert.ok(article,slug);
    assert.ok(page.includes('Por ReinierTutoriales'),slug);
    assert.ok(page.includes(`datetime="${article.datePublished}"`),slug);
    assert.ok(page.includes(`datetime="${article.dateModified}"`),slug);
    assert.ok(!sitemap.includes(`/guias/${slug}/`),slug);
  }
});


test('la portada presenta un proyecto destacado y enlaza las mismas publicaciones que sus fichas', async () => {
  assert.equal((html.match(/data-featured="true"/g) || []).length, 1);
  assert.match(html, /<article[^>]+data-featured="true"[^>]*>[\s\S]*?VireoFlux TV/);
  assert.match(html, /src="\/media\/velocitycopy-transfer\.webp"[^>]*loading="lazy"/);
  await access('build/media/velocitycopy-transfer.webp');
  for (const [slug, repo] of [['vireoflux-tv','VireoFlux-TV'], ['velocitycopy','VelocityCopy'],
    ['vireolumatv','VireoLumaTV-browser'], ['repartocopier','disk-duplicator']]) {
    const page = await readFile(`build/aplicaciones/${slug}/index.html`, 'utf8');
    const release = page.match(/<a class="button primary" href="(https:\/\/github\.com\/ReinierTutoriales\/[^/]+\/releases\/tag\/v[^"]+)"/)?.[1];
    assert.ok(release, slug);
    assert.ok(release.includes(`/${repo}/releases/tag/`), slug);
    assert.ok(html.includes(`href="${release}"`), slug);
    const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const app = graph.find(node => node['@type'] === 'SoftwareApplication');
    assert.equal(app?.softwareVersion, release.split('/').at(-1).slice(1), slug);
    assert.equal(app?.releaseNotes, release);
  }
});

test('el apoyo voluntario usa un icono local y no carga recursos de PayPal', async () => {
  await access('build/icons/paypal.svg');
  const paypal = 'https://www.paypal.com/paypalme/ReinierTutoriales';
  assert.match(html, /href="#apoyar"[^>]*><i class="ui-icon" data-icon="paypal" aria-hidden="true"><\/i> Apoyar mi trabajo/);
  const section = html.match(/<section[^>]+id="apoyar"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section);
  assert.ok(section.includes('aporte voluntario'));
  assert.ok(section.includes(`href="${paypal}"`));
  assert.match(section, /<i class="ui-icon" data-icon="paypal" aria-hidden="true"><\/i>/);
  assert.ok(section.includes('referrerpolicy="no-referrer"'));
  assert.doesNotMatch(section, /<(?:form|iframe|script)\b/i);
  assert.doesNotMatch(html, /<(?:img|script|iframe|link)\b[^>]*(?:src|href)="https:\/\/(?:[^/"]+\.)?paypal\.(?:com|me)/i);
});
