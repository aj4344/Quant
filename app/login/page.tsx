'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [passphrase, setPassphrase] = useState('')
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const res = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ passphrase }), headers: { 'Content-Type': 'application/json' } })
    if (res.ok) router.push('/dashboard')
    else { const j = await res.json(); setError(j?.error || 'Login failed') }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm bg-white p-6 rounded-md shadow">
        <h2 className="text-lg font-medium mb-4">Enter passphrase</h2>
        <input type="password" value={passphrase} onChange={e => setPassphrase(e.target.value)} className="w-full p-2 border rounded mb-3" placeholder="Passphrase" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
        {error && <p className="mt-3 text-red-600">{error}</p>}
      </form>
    </div>
  )
}
