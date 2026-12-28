import { useEffect, useState } from 'react'
import { ChevronsUp, Moon, Sun } from 'lucide-react'
import { AmbiencePicker } from './AmbiencePicker'

interface NavbarProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  currentMonth: number
  selectedMonth: number
  onSelectMonth: (month: number) => void
  onOpenContact: () => void
}

export const Navbar = ({ theme, onToggleTheme, currentMonth, selectedMonth, onSelectMonth, onOpenContact }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <>
      <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="/#" className="topbar-brand" aria-label="Stefe — Accueil">
          stefe<span className="topbar-brand__dot">.</span>
        </a>
        <nav className="topbar-right" aria-label="Navigation principale">
          <a href="/#realisations" className="topbar-link">Projets</a>
          <a href="/#experiences" className="topbar-link">Démo</a>
          <button type="button" className="topbar-link" onClick={onOpenContact}>Contact</button>
          <AmbiencePicker currentMonth={currentMonth} selectedMonth={selectedMonth} onSelect={onSelectMonth} />
          <button onClick={onToggleTheme} aria-label="Basculer le thème" className="theme-toggle">
            {theme === 'light' ? <Moon /> : <Sun />}
          </button>
        </nav>
      </header>

      <button
        type="button"
        hidden={!scrolled}
        className={`back-to-top ${scrolled ? 'is-visible' : ''}`}
        aria-label="Remonter en haut de la page"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronsUp aria-hidden="true" />
        <span>Haut</span>
      </button>
    </>
  )
}
