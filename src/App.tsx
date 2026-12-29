import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { useTheme } from './hooks/useTheme'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AppBar } from './components/AppBar'
import { AppDetail } from './components/AppDetail'
import { Contact } from './components/Contact'
import { ContactForm } from './components/ContactForm'
import { AMBIENCES } from './data/ambiences'
import { countView } from './analytics'

import { APPS, projectPath } from './data/content'
import { ProjectPage } from './components/ProjectPage'

// Outil local : absent du site publié.
const EditPanel = import.meta.env.DEV
  ? lazy(() => import('./components/EditPanel').then(m => ({ default: m.EditPanel })))
  : null

export default function App({ path, initialMonth }: { path: string; initialMonth: number }) {
  const project = APPS.find(app => projectPath(app.id) === path)
  const { theme, toggle } = useTheme()
  const [selectedApp, setSelectedApp] = useState<string | null>(null)
  const [showContact, setShowContact] = useState(false)
  const [contactOrigin, setContactOrigin] = useState(path)
  const [currentMonth, setCurrentMonth] = useState(initialMonth)
  useEffect(() => {
    const month = new Date().getMonth()
    setCurrentMonth(month)
    setSelectedMonth(month)
  }, [])
  const [selectedMonth, setSelectedMonth] = useState(currentMonth)
  const ambience = AMBIENCES[selectedMonth]
  const openContact = useCallback(() => {
    setContactOrigin(path)
    setShowContact(true)
    countView('/contact/ouvert')
  }, [path])
  const openContactFrom = useCallback((id: string) => {
    openContact()
    setContactOrigin(projectPath(id))
    setSelectedApp(null)
  }, [openContact])
  const openApp = useCallback((id: string) => {
    setSelectedApp(id)
    countView(projectPath(id))
  }, [])

  return (
    <div className="site-shell" data-month={selectedMonth} data-season={ambience.season}>
      <Navbar
        theme={theme}
        onToggleTheme={toggle}
        currentMonth={currentMonth}
        selectedMonth={selectedMonth}
        onSelectMonth={setSelectedMonth}
        onOpenContact={openContact}
      />
      <main>
        {project ? <ProjectPage app={project} selectedMonth={selectedMonth} onOpenContact={openContactFrom} /> : <>
        <Hero selectedMonth={selectedMonth} onOpenContact={openContact} />
        <section className="expertise-section" aria-labelledby="expertise-title">
          <div className="expertise-heading">
            <h2 id="expertise-title">Du besoin métier à l’outil de pilotage.</h2>
            <p>Près de 30 ans d’expérience informatique, de l’industrie aux collectivités territoriales. Mon approche : comprendre les usages, valoriser les données existantes et concevoir des outils réellement utiles au quotidien.</p>
          </div>
          <div className="expertise-grid">
            <article><h3>Comprendre</h3><p>Analyser les besoins, les processus et les difficultés du terrain pour définir les bons indicateurs.</p></article>
            <article><h3>Structurer</h3><p>Fiabiliser et croiser les fichiers Excel, PDF, CSV, API et bases de données. Automatiser les tâches répétitives.</p></article>
            <article><h3>Valoriser</h3><p>Transformer les chiffres en tableaux de bord, visualisations, alertes et rapports d’aide à la décision.</p></article>
            <article><h3>Concrétiser</h3><p>Développer des applications métier adaptées aux usages, accessibles et agréables à utiliser.</p></article>
          </div>
        </section>
        <section className="departures-section" id="realisations" aria-labelledby="work-title">
          <div className="departures-heading">
            <p className="departures-kicker">DONNÉES, OUTILS MÉTIER & CRÉATION</p>
            <h2 id="work-title">Mes réalisations</h2>
            <p className="projects-intro">Des repas scolaires au suivi de 800 iPads : découvrez comment je transforme les données en outils de pilotage, tout en conciliant design et simplicité d’usage.</p>
          </div>
          <AppBar selectedId={selectedApp} onSelect={openApp} />
        </section>
        </>}
        <Contact onOpenContact={openContact} />
      </main>
      <AppDetail selectedId={selectedApp} onClose={() => setSelectedApp(null)} onOpenContact={openContactFrom} />
      {EditPanel && !import.meta.env.SSR && location.search === '?captures' && <Suspense fallback={null}><EditPanel /></Suspense>}
      <ContactForm origin={contactOrigin} open={showContact} onClose={() => setShowContact(false)} />
    </div>
  )
}