import { renderToString } from 'react-dom/server'
import App from './App'
export { APPS, projectPath } from './data/content'
export { default as shareImage } from './assets/strasbourg-sunset.webp'

export function render(path: string, initialMonth: number) {
  return renderToString(<App path={path} initialMonth={initialMonth} />)
}
