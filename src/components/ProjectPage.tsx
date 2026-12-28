import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { APPS, projectPath, type AppProject } from '../data/content'
import { ProjectArt } from './ProjectArt'
import { CityScene } from './CityScene'
import { Invitation } from './Invitation'

export function ProjectPage({ app, selectedMonth, onOpenContact }: { app: AppProject; selectedMonth: number; onOpenContact: (origin: string) => void }) {
  const index = APPS.indexOf(app)
  const next = APPS[(index + 1) % APPS.length]
  return <article className="case">
    <header className="portfolio-hero">
      <div className="portfolio-copy">
        <a href="/#realisations"><ArrowLeft size={16}/> Tous les projets</a>
        <h1>{app.name}<span>{app.tagline}</span></h1>
        <p className="portfolio-description">{app.summary}</p>
      </div>
      <div className="portfolio-art"><div className="portfolio-art__scene"><CityScene selectedMonth={selectedMonth}/></div></div>
    </header>
    <div className="case-body">
      <div>
        <p className="departures-kicker">{app.category}</p>
        <h2>{app.question}</h2>
        <p>{app.description}</p>
        {app.id === 'flippy' && <p>En mode station radar, une tablette fait défiler les vols en direct puis les passages récents. Sélectionner un appareil met le défilement en pause pour lire son billet.</p>}
        {app.url && <a href={app.url}>Découvrir {app.name} <ArrowUpRight size={17}/></a>}
        {app.github && <a href={app.github}>Code source sur GitHub <ArrowUpRight size={17}/></a>}
      </div>
      <ProjectArt id={app.id}/>
    </div>
    {app.captures && <section className="case-captures" aria-label={'Aperçu de ' + app.name}>
      {app.captures.map(capture => <figure key={capture.src}>
        <a href={capture.src} target="_blank" rel="noreferrer" aria-label={'Agrandir : ' + capture.alt}>
          <img src={capture.src} width={capture.width} height={capture.height} alt={capture.alt} loading="lazy" decoding="async"/>
        </a>
        <figcaption>{capture.caption}</figcaption>
      </figure>)}
      <p>Écrans reconstitués avec des données fictives.</p>
    </section>}
    <Invitation app={app} onOpenContact={onOpenContact} />
    <nav aria-label="Autres projets"><a href="/#realisations">Toutes les réalisations</a>
      <a href={projectPath(next.id)}>Projet suivant · {next.name} →</a></nav>
  </article>
}
