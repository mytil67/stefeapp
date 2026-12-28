import { useEffect, useState } from 'react'
import { setStatsRefused, statsRefused } from '../analytics'

export function StatsChoice() {
  const [refused, setRefused] = useState(false)
  useEffect(() => setRefused(statsRefused()), [])

  const toggle = () => {
    setStatsRefused(!refused)
    setRefused(!refused)
  }

  return <p className="stats-choice">
    <span role="status">{refused
      ? 'Tes visites ne sont pas comptées sur cet appareil.'
      : 'Ce site compte ses visites avec Vercel, sans cookie ni profil publicitaire.'}</span>
    <button type="button" onClick={toggle}>{refused ? 'Compter mes visites' : 'Ne pas compter mes visites'}</button>
  </p>
}
