export default function SupabaseSetupNotice() {
  return (
    <div
      role="status"
      className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200"
    >
      Supabase isn’t configured. You’re using local demo mode; accounts and lineups stay
      in this browser. Add your project URL and public anon key in Replit Secrets for real
      sign-in and shared, live data.
    </div>
  )
}
