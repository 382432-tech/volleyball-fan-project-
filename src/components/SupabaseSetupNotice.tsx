export default function SupabaseSetupNotice() {
  return (
    <div
      role="status"
      className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200"
    >
      Supabase isn’t configured. Add your project URL and public anon key in Replit Secrets
      to enable sign-in, live player data, and saved lineups.
    </div>
  )
}
