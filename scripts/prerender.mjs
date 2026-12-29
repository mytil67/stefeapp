import { build } from 'vite'
import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const cache = 'node_modules/.stefe-ssr'
await build({
  publicDir: false,
  build: { ssr: 'src/render.tsx', outDir: cache, rollupOptions: { output: { entryFileNames: 'render.mjs' } } },
})
const { APPS, render, projectPath, shareImage } = await import(pathToFileURL(resolve(cache, 'render.mjs')))
const origin = new URL(process.env.SITE_URL || 'https://stefe.app').origin
const template = await readFile('dist/index.html', 'utf8')
const month = new Date().getUTCMonth()
const htmlEscape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const person = {
  '@type': 'Person', '@id': origin + '/#stefe', name: 'Stefe',
  jobTitle: 'Responsable informatique et développeuse d’applications métier', url: origin + '/',
  knowsAbout: ['Analyse des besoins métier', 'Analyse de données', 'Tableaux de bord analytiques', 'Visualisation de données', 'Automatisation du reporting', 'Développement web'],
  homeLocation: { '@type': 'City', name: 'Strasbourg' },
  sameAs: ['https://www.linkedin.com/in/stephanie-martinot-tellier-b046004b/', 'https://github.com/mytil67'],
}
const site = { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: 'Stefe', inLanguage: 'fr-FR', publisher: { '@id': person['@id'] } }
const ids = new Set(APPS.map(project => project.id))
for (const project of APPS) {
  if (!project.seoTitle || !project.seoDescription || !project.related.length || project.related.some(id => !ids.has(id) || id === project.id)) throw Error('Invalid project SEO data: ' + project.id)
}
await mkdir('dist/projets', { recursive: true })
await access('dist' + shareImage)
const urls = []
for (const project of [null, ...APPS]) {
  const path = project ? projectPath(project.id) : '/'
  const url = origin + path
  urls.push(url)
  const title = project ? project.name + ' – ' + project.seoTitle + ' | Stefe' : template.match(/<title>(.*?)<\/title>/)[1]
  const description = project ? project.seoDescription : template.match(/<meta name="description" content="([^"]+)"/)[1]
  const mainEntity = project ? {
    '@type': 'CreativeWork', name: project.name, description, url, inLanguage: 'fr',
    creator: { '@id': person['@id'] }, ...(project.url && { sameAs: project.url }),
  } : {
    '@type': 'ItemList', name: 'Réalisations de Stefe',
    itemListElement: APPS.map((app,i) => ({
      '@type': 'ListItem', position: i+1, name: app.name, url: origin + projectPath(app.id),
    })),
  }
  const graph = { '@context': 'https://schema.org', '@graph': [
    person, site, { '@type': project ? 'WebPage' : 'CollectionPage', url, name: title,
      description, inLanguage: 'fr-FR', author: { '@id': person['@id'] }, isPartOf: { '@id': site['@id'] }, mainEntity,
      ...(project && { breadcrumb: { '@id': url + '#breadcrumb' } }) },
    ...(project ? [{ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: origin + '/' },
      { '@type': 'ListItem', position: 2, name: project.name, item: url },
    ] }] : []),
  ]}
  const meta = [
    '<title>'+htmlEscape(title)+'</title>',
    '<meta name="description" content="'+htmlEscape(description)+'">',
    '<link rel="canonical" href="'+url+'">',
    ...Object.entries({ title, description, url, type: 'website', locale: 'fr_FR', site_name: 'Stefe',
      image: origin + shareImage, 'image:alt': 'Illustration de Strasbourg au coucher du soleil' })
      .map(([key,value]) => '<meta property="og:'+key+'" content="'+htmlEscape(value)+'">'),
    '<meta name="twitter:card" content="summary_large_image">',
    '<script type="application/ld+json">'+JSON.stringify(graph).replaceAll('<','\\u003c')+'</script>',
  ].join('\n    ')
  const markup = render(path, month)
  const html = template.replace(/<title>.*?<\/title>\s*<meta name="description"[^>]*>/, () => meta)
    .replace('<div id="root"></div>', () => '<div id="root" data-month="'+month+'">'+markup+'</div>')
  if ((html.match(/<h1[ >]/g) || []).length !== 1 || !html.includes('rel="canonical"')) throw Error('Invalid page: '+path)
  await writeFile(project ? 'dist'+path+'.html' : 'dist/index.html', html)
}
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  urls.map(url => '  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
console.log('Generated '+urls.length+' pages for '+origin)
