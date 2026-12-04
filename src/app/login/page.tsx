'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { toast } from '@/components/Toast'
import Link from 'next/link'
import { isSupabaseConfigured } from '@/lib/supabase/client'
import SupabaseSetupNotice from '@/components/SupabaseSetupNotice'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { user, signIn, startDemoSession } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.replace('/')
    }
  }, [user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (!email || !password) {
        toast('Please enter both email and password', 'error')
        return
      }

      if (!email.includes('@')) {
        toast('Please enter a valid email address', 'error')
        return
      }

      const { error } = await signIn(email, password)
      if (error) {
        toast(error.message, 'error')
      } else {
        toast('Successfully signed in!', 'success')
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not sign in. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleDemoSignIn = async () => {
    setLoading(true)
    try {
      const { error } = await startDemoSession()
      if (error) {
        toast(error.message, 'error')
      } else {
        toast('Demo session started in this browser.', 'success')
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not start the demo session.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex-1 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-8">
          <h1 className="text-2xl font-bold text-center mb-6 text-[color:var(--color-court-blue)]">
            Sign In to Spike Hub
          </h1>

          {!isSupabaseConfigured && <div className="mb-4"><SupabaseSetupNotice /></div>}
          {!isSupabaseConfigured ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Start a browser-only demo session to explore the app. No password or real account is needed.
              </p>
              <button
                type="button"
                onClick={handleDemoSignIn}
                disabled={loading}
                className="w-full py-3 bg-[color:var(--color-court-blue)] text-white rounded-lg hover:bg-opacity-90 transition-opacity disabled:opacity-50 font-medium"
              >
                {loading ? 'Starting Demo...' : 'Continue as Demo User'}
              </button>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-[color:var(--color-spike-gold)]"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-[color:var(--color-spike-gold)]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[color:var(--color-court-blue)] text-white rounded-lg hover:bg-opacity-90 transition-opacity disabled:opacity-50 font-medium"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
          )}

          <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
            {isSupabaseConfigured ? (
              <>
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="text-[color:var(--color-court-blue)] hover:underline">
                  Sign Up
                </Link>
              </>
            ) : (
              'Real account sign-in becomes available after Supabase is configured.'
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
