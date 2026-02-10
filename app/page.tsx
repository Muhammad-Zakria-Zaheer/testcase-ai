"use client"

import { useState } from "react"

export default function Home() {
  const [feature, setFeature] = useState("")
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ feature })
    })

    const result = await res.json()
    setData(result.output)
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-600 to-slate-900 text-white p-8">

      <h1 className="text-4xl font-bold text-center mb-6">TestCase AI</h1>
      <h6 className=" text-center mb-6">M Zakria - muhammadzakria977@gmail.com</h6>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl text-black shadow">
        <textarea
          className="w-full border rounded p-3 h-24"
          value={feature}
          onChange={(e) => setFeature(e.target.value)}
          placeholder="Login with email and password"
        />

        <button
          onClick={generate}
          className="mt-4 w-full bg-indigo-600 text-white py-2 rounded"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>


      {data && (
        <div className="max-w-6xl mx-auto mt-10 bg-white text-black rounded-xl p-6 shadow">

          {/* Scenarios */}
          <h2 className="text-xl font-semibold mb-3">Scenarios</h2>
          <ul className="list-disc pl-5 mb-6">
            {data.scenarios.map((s: string, i: number) => (
              <li key={i}>{s}</li>
            ))}
          </ul>

          {/* Table */}
          <h2 className="text-xl font-semibold mb-3">Test Cases</h2>

          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 text-sm">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Scenario</th>
                  <th className="p-2 border">Steps</th>
                  <th className="p-2 border">Expected</th>
                  <th className="p-2 border">Priority</th>
                </tr>
              </thead>
              <tbody>
                {data.testCases.map((t: any, i: number) => (
                  <tr key={i} className="even:bg-gray-50">
                    <td className="border p-2">{t.id}</td>
                    <td className="border p-2">{t.scenario}</td>
                    <td className="border p-2">{t.steps}</td>
                    <td className="border p-2">{t.expected}</td>
                    <td className="border p-2 font-semibold">{t.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}
    </main>
  )
}
