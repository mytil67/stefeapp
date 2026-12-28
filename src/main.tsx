import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { startStats } from './analytics'
import './index.css'

const root = document.getElementById('root')!
const path = location.pathname.replace(/\/$/, '') || '/'
const month = Number(root.dataset.month ?? new Date().getMonth())
const view = <React.StrictMode><App path={path} initialMonth={month} /></React.StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, view)
else createRoot(root).render(view)
startStats()
