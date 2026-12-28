import { inject, pageview } from '@vercel/analytics'

// Mesure d'audience Vercel : sans cookie, seulement sur le site publié.
// L'offre gratuite n'inclut pas les événements personnalisés : les étapes utiles
// (projet ouvert, contact) sont donc comptées comme des pages vues.
const REFUSAL = 'stefe-sans-statistiques'
const enabled = () => import.meta.env.PROD && location.hostname === 'stefe.app'

export function statsRefused() {
  try { return localStorage.getItem(REFUSAL) === '1' } catch { return false }
}

export function setStatsRefused(refused: boolean) {
  try {
    if (refused) localStorage.setItem(REFUSAL, '1')
    else localStorage.removeItem(REFUSAL)
  } catch { /* stockage indisponible : le choix vaut pour cette page */ }
  if (!refused) startStats()
}

export function startStats() {
  if (!enabled() || statsRefused()) return
  inject({ mode: 'production', beforeSend: event => statsRefused() ? null : event })
}

export function countView(path: string) {
  if (enabled() && !statsRefused()) pageview({ path })
}
