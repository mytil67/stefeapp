import { ArrowUpRight } from 'lucide-react'
import type { AppProject } from '../data/content'

interface InvitationProps { app: AppProject; onOpenContact: (origin: string) => void }

export const Invitation = ({ app, onOpenContact }: InvitationProps) => (
  <aside className="invitation" aria-labelledby="invitation-title">
    <div>
      <h3 id="invitation-title">Un besoin similaire&nbsp;?</h3>
      <p>{app.invitation}</p>
    </div>
    <button type="button" onClick={() => onOpenContact(app.id)}>En parler <ArrowUpRight aria-hidden="true" /></button>
  </aside>
)
