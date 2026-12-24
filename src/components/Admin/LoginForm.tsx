'use client'

import { useActionState } from 'react'
import { signIn } from '@/lib/admin/actions'
import { ArrowRight, Lock } from 'lucide-react'

export default function LoginForm() {
  const [{ error }, formAction, loading] = useActionState(signIn, { error: null })

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f2f1ec] absolute inset-0 z-[100] px-4 font-sans">
      <div className="w-full max-w-[420px] p-10 bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-neutral-100">
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
             <Lock className="w-8 h-8 text-[#c2410c]" />
          </div>
          <h2 className="text-3xl font-bold text-neutral-900 font-space-grotesk tracking-tight">Admin Access</h2>
          <p className="mt-2 text-sm text-neutral-500 font-medium">Please sign in to continue</p>
        </div>

        <form className="space-y-6" action={formAction}>
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2">Email address</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:border-transparent transition-all duration-200"
                placeholder="admin@example.com"
                name="email"
                autoComplete="username"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                required
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:border-transparent transition-all duration-200"
                placeholder="••••••••"
                name="password"
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-4 rounded-xl border border-red-100 font-medium text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group w-full flex justify-center items-center gap-2 px-4 py-3.5 text-white bg-[#ea580c] rounded-xl hover:bg-[#c2410c] focus:outline-none focus:ring-2 focus:ring-[#ea580c] focus:ring-offset-2 disabled:opacity-50 transition-all duration-300 font-semibold shadow-lg shadow-orange-500/30"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
            {!loading && <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>
      </div>
    </div>
  )
}
