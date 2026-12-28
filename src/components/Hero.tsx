import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { CityScene } from './CityScene'
interface HeroProps { selectedMonth: number; onOpenContact: () => void }

export const Hero = ({ selectedMonth, onOpenContact }: HeroProps) => (
  <section className="portfolio-intro" aria-labelledby="hero-title">
    <div className="portfolio-hero">
      <div className="portfolio-copy">
        <p className="portfolio-eyebrow"><span /> Strasbourg · Portfolio</p>
        <p className="portfolio-hello">Moi, c’est <strong>Stefe.</strong></p>
        <h1 id="hero-title">Du caractère.<br />Du design.<br /><span>Et du code.</span></h1>
        <p className="portfolio-description">Développeuse web et responsable informatique à Strasbourg, je crée des applications métier et des identités graphiques.</p>
        <div className="portfolio-actions">
          <a className="portfolio-primary" href="#realisations">Explorer mes projets <ArrowDown aria-hidden="true" /></a>
          <button className="portfolio-contact" type="button" onClick={onOpenContact}>On en parle ? <ArrowUpRight aria-hidden="true" /></button>
        </div>
      </div>
      <figure className="portfolio-art">
        <div className="portfolio-art__scene"><CityScene selectedMonth={selectedMonth} /></div>
      </figure>
    </div>
  </section>
)
