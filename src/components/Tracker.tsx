import { useEffect } from 'react'
import { SETTINGS_HREF, WEEKS_HREF, parseRoute, useHash } from '../lib/route.ts'
import { SettingsPage } from '../pages/SettingsPage.tsx'
import type { Account } from '../pages/SettingsPage.tsx'
import { WeekPage } from '../pages/WeekPage.tsx'
import { WeeksPage } from '../pages/WeeksPage.tsx'
import { program } from '../program/program.ts'
import type { CycleStore } from '../state/store.ts'
import { useCycle } from '../state/useCycle.ts'

type Props = {
  store: CycleStore
  /** The signed-in account. Missing in preview mode, where nothing syncs. */
  account?: Account
}

export function Tracker({ store, account }: Props) {
  const { state, pending, error, apply } = useCycle(store)
  const hash = useHash()
  const route = parseRoute(hash, program.weeks.length)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [hash])

  return (
    <>
      <header className="topbar">
        <a className="brand" href={WEEKS_HREF}>
          Oly Tracker
        </a>
        <nav aria-label="Main">
          {account && (
            <span className={pending ? 'sync is-pending' : 'sync'} role="status">
              {pending ? 'Syncing…' : 'Synced'}
            </span>
          )}
          <a href={SETTINGS_HREF} aria-current={route.page === 'settings' ? 'page' : undefined}>
            Maxes
          </a>
        </nav>
      </header>

      {!account && (
        <p className="banner">
          Preview mode: sign-in and sync are not set up yet. Changes are saved in this browser only.
        </p>
      )}
      {error && (
        <p className="banner banner-error" role="alert">
          {error}
        </p>
      )}

      {state === null ? (
        !error && <p className="loading">Loading…</p>
      ) : route.page === 'week' ? (
        <WeekPage key={route.weekIndex} program={program} state={state} apply={apply} weekIndex={route.weekIndex} />
      ) : route.page === 'settings' ? (
        <SettingsPage program={program} state={state} apply={apply} account={account} />
      ) : (
        <WeeksPage program={program} state={state} />
      )}
    </>
  )
}
