"use client"

import { useState, FormEvent } from "react"
import { signIn } from "next-auth/react"

const DEFAULT_EMAIL = "demo@scheduly.dev"
const DEFAULT_PASSWORD = "12345"

export default function LoginPage() {
  const [email, setEmail] = useState(DEFAULT_EMAIL)
  const [password, setPassword] = useState(DEFAULT_PASSWORD)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const result = await signIn("credentials", {
      redirect: true,
      callbackUrl: "/dashboard",
      email,
      password,
    })

    if (result?.error) {
      setError("Invalid credentials")
      setLoading(false)
    }
  }

  const handleDemo = async () => {
    setLoading(true)
    setError(null)
    await signIn("credentials", {
      redirect: true,
      callbackUrl: "/dashboard",
      email: DEFAULT_EMAIL,
      password: DEFAULT_PASSWORD,
    })
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0F172A] p-6 shadow-xl">
        <div className="mb-6">
          <h1 className="text-xl font-semibold">Sign in</h1>
          <p className="text-sm text-slate-400 mt-1">
            Use the demo credentials to access the dashboard.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-slate-300 mb-1">Email</label>
            <input
              className="w-full rounded-lg border border-white/10 bg-[#0B0F19] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1">Password</label>
            <input
              className="w-full rounded-lg border border-white/10 bg-[#0B0F19] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4">
          <button
            type="button"
            disabled={loading}
            onClick={handleDemo}
            className="w-full rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/5 transition disabled:opacity-60"
          >
            Sign in as demo user
          </button>
          <p className="mt-2 text-xs text-slate-500">
            Demo password is set via AUTH_DEMO_PASSWORD (default: 12345).
          </p>
        </div>
      </div>
    </div>
  )
}

