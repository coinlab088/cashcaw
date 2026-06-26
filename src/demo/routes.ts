import { getDemoScenario } from '../data/demo'

export type DemoRoute =
  | { type: 'hub' }
  | { type: 'app'; scenarioId: string }

export function stripBasePath(pathname: string): string {
  const base = import.meta.env.BASE_URL
  if (base === '/') return pathname
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base
  if (pathname === prefix || pathname === `${prefix}/`) return '/'
  if (pathname.startsWith(`${prefix}/`)) {
    return pathname.slice(prefix.length)
  }
  return pathname
}

export function resolveDemoRoute(appPath: string): DemoRoute | null {
  const normalized = appPath.replace(/\/+$/, '') || '/'

  if (normalized === '/demo') {
    return { type: 'hub' }
  }

  const match = normalized.match(/^\/demo\/app\/([^/]+)$/)
  if (match) {
    const scenarioId = match[1]
    if (getDemoScenario(scenarioId)) {
      return { type: 'app', scenarioId }
    }
  }

  return null
}

export function demoAppUrl(scenarioId: string): string {
  const base = import.meta.env.BASE_URL
  const joined = `${base}demo/app/${scenarioId}`.replace(/\/{2,}/g, '/')
  return joined.startsWith('/') ? joined : `/${joined}`
}
