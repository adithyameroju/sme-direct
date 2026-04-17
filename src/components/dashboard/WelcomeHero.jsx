function displayFirstName(username) {
  if (!username) return 'there'
  const raw = String(username).trim()
  const local = raw.includes('@') ? raw.split('@')[0] : raw.split(/\s+/)[0]
  if (!local) return 'there'
  return local.charAt(0).toUpperCase() + local.slice(1).toLowerCase()
}

/** Plain welcome line — no card or background. */
export function WelcomeHero({ username }) {
  const name = displayFirstName(username)
  return (
    <p className="text-lg sm:text-xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">
      {`Hi ${name}, here's a snapshot of your SME direct business`}
    </p>
  )
}
