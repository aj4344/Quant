import Link from 'next/link'

export default function Home() {
  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">ETS Quant Simulator</h1>
      <p className="mb-6">Mobile-first GRE Quant practice and mock test app. Please <Link href="/login" className="text-blue-600">login</Link> to continue.</p>
    </main>
  )
}
