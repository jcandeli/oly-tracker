type Props = { error: string | null; onSignIn: () => void }

export function SignInPage({ error, onSignIn }: Props) {
  return (
    <main className="signin">
      <h1>Oly Tracker</h1>
      <p>Sign in to open your training cycle. Your progress syncs across your devices.</p>
      <button type="button" className="button button-primary" onClick={onSignIn}>
        Sign in with Google
      </button>
      {error && (
        <p className="banner banner-error" role="alert">
          {error}
        </p>
      )}
    </main>
  )
}
