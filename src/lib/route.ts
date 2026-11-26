import { useSyncExternalStore } from 'react'

// Routes live in the URL hash (#/week/3) so that refreshing or opening a link
// works on GitHub Pages, which only serves index.html at the site root.

export type Route = { page: 'weeks' } | { page: 'week'; weekIndex: number } | { page: 'settings' }

export const WEEKS_HREF = '#/'
export const SETTINGS_HREF = '#/settings'
export const weekHref = (weekIndex: number) => `#/week/${weekIndex + 1}`

export function parseRoute(hash: string, weekCount: number): Route {
  const path = hash.replace(/^#\/?/, '')
  if (path === 'settings') return { page: 'settings' }

  const week = /^week\/(\d+)$/.exec(path)
  if (week) {
    const number = Number(week[1])
    if (number >= 1 && number <= weekCount) return { page: 'week', weekIndex: number - 1 }
  }
  return { page: 'weeks' }
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** The current URL hash; re-renders when it changes. */
export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash)
}
