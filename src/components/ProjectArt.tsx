import { Plane, ArrowRight, Building2, Check, FileText, LockKeyhole, MessagesSquare, School, Tablet, Users, Utensils } from 'lucide-react'

const designs = {
  repa: [Utensils, 'Repas par semaine', '#1854ac', '#cee4ff'],
  oasis: [School, 'Inscriptions', '#09634f', '#b9ebd7'],
  zapi: [Tablet, '800 iPads', '#523b92', '#e3d6ff'],
  codec: [Users, 'Conseils d’école', '#923829', '#ffcfad'],
  qrcode: [MessagesSquare, 'Questions suivies', '#275e7c', '#bdebf4'],
  copro: [Building2, 'Charges de l’immeuble', '#1b6b62', '#c5ebe5'],
} as const

export function ProjectArt({ id }: { id: string }) {
  const design = designs[id as keyof typeof designs]
  if (design) {
    const [Icon, title, color, background] = design
    return <span aria-hidden="true" className="art" style={{ color, background }}>
      <span className="mini-panel"><b><Icon />{title}</b>
        {id === 'codec' || id === 'qrcode'
          ? <span className="mini-list">{[75,55,85].map(w => <i key={w} style={{width:w+'%'}}><Check /></i>)}</span>
          : <span className="bars">{(id === 'repa' ? [40,74,85,58,96,72,48] : id === 'zapi' ? [50,70,42,63,92,55] : id === 'copro' ? [62,80,54,71] : [30,39,65,56,79,98]).map(h => <i key={h} style={{height:h+'%'}} />)}</span>}
      </span>
    </span>
  }
  return <span aria-hidden="true" className={'art art-'+id}>
    {id === 'flippy' && <><i /><Plane /><Plane /><Plane /><b>100 km</b></>}
    {id === 'nodrive' && <><FileText /><i /><LockKeyhole /><i /><Check /></>}
    {id === 'credi' && <><FileText /><b>PDF</b><ArrowRight /><Utensils /></>}
    {id === 'bauhaus' && <><i /><i /><i /><i /></>}
    {id === 'voxcloud' && Array.from({length:34},(_,i) => <i key={i} style={{height: (12+Math.abs(Math.cos(i*.38)*Math.sin(i*.15))*65)+'%'}} />)}
    {id === 'studio' && Array.from({length:14},(_,i) => <i key={i} style={{transform:'rotate('+i*11+'deg)'}} />)}
  </span>
}
