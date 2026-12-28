import { ProjectArt } from './ProjectArt'
import { KeyboardEvent as ReactKeyboardEvent, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { APPS, projectPath } from '../data/content'
import { useScreenshots } from '../hooks/useScreenshots'
import { ScreenshotGallery } from './ScreenshotGallery'
import { Invitation } from './Invitation'

interface AppDetailProps { selectedId: string | null; onClose: () => void; onOpenContact: (origin: string) => void }

export const AppDetail = ({ selectedId, onClose, onOpenContact }: AppDetailProps) => {
  const app = APPS.find((item) => item.id === selectedId)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const projectIndex = app ? APPS.indexOf(app) + 1 : 0
  const { screenshots } = useScreenshots(selectedId)

  useEffect(() => {
    if (!app) return
    const previousFocus = document.activeElement as HTMLElement | null
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.body.classList.add('dialog-open')
    window.addEventListener('keydown', closeOnEscape)
    closeRef.current?.focus()
    return () => {
      document.body.classList.remove('dialog-open')
      window.removeEventListener('keydown', closeOnEscape)
      previousFocus?.focus()
    }
  }, [app, onClose])

  const trapFocus = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Tab' || !panelRef.current) return
    const focusable = [...panelRef.current.querySelectorAll<HTMLElement>('button, a[href]')]
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }

  return <AnimatePresence>{app && (
    <motion.div className="detail-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <motion.article
        ref={panelRef}
        onKeyDown={trapFocus}
        className="detail-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      >

        <button ref={closeRef} className="detail-close" onClick={onClose} aria-label="Fermer"><X /></button>
        <div className="detail-titlebar"><span>Dans les coulisses du projet</span><span>PORTFOLIO · PROJET {String(projectIndex).padStart(2, '0')}</span></div>
        <div className="detail-code">RÉALISATION · {app.id.toUpperCase()}</div>

        <div className="detail-layout">
          <div>
            <span className="detail-category">{app.tagline}</span>
            <h3 id="detail-title">{app.name}</h3>
          </div>
          <div className="detail-copy">
            <h4>{app.question}</h4>
            <p>{app.description}</p>
            {(app.url || app.github) && (
              <div className="detail-actions">
                {app.url && <a href={app.url} target="_blank" rel="noreferrer">Découvrir le projet <ArrowUpRight /></a>}
                {app.github && <a href={app.github} target="_blank" rel="noreferrer" className="detail-link--secondary">Code source GitHub <ArrowUpRight /></a>}
              </div>
            )}
          </div>
        </div>
        {screenshots.length ? <ScreenshotGallery screenshots={screenshots} /> :
          <figure className="detail-art"><ProjectArt id={app.id} /><figcaption>Illustration du projet</figcaption></figure>}
        <a className="demo-link" href={projectPath(app.id)}>Fiche complète de {app.name} →</a>
        <Invitation app={app} onOpenContact={onOpenContact} />
      </motion.article>
    </motion.div>
  )}</AnimatePresence>
}
