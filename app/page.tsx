"use client"

import { useState } from "react"

export default function Home() {
  const [feature, setFeature] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState("")

  const generate = async () => {
    if (feature.length < 5) return

    setLoading(true)

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ feature })
    })

    const data = await res.json()
    setResult(data.output)

    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <h1 className="text-3xl font-bold">TestCase AI</h1>
      <p className="text-gray-600 mb-6">
        Generate QA test cases instantly
      </p>

      <textarea
        className="w-full max-w-2xl h-32 border rounded p-3"
        placeholder="Login with email and password"
        value={feature}
        onChange={(e) => setFeature(e.target.value)}
      />

      <button
        onClick={generate}
        className="mt-4 px-6 py-3 bg-black text-white rounded"
      >
        {loading ? "Generating..." : "Generate Test Cases"}
      </button>

      {result && (
        <pre className="mt-6 bg-white p-4 rounded shadow w-full max-w-4xl whitespace-pre-wrap">
          {result}
        </pre>
      )}
    </main>
  )
}
