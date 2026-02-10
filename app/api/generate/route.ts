import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req: Request) {
  const { feature } = await req.json()

 const prompt = `
Act as a senior QA engineer.

Return ONLY valid JSON in this format:

{
  "scenarios": ["..."],
  "testCases": [
    {
      "id": "TC-01",
      "scenario": "...",
      "steps": "...",
      "expected": "...",
      "priority": "High"
    }
  ],
  "positive": ["..."],
  "negative": ["..."],
  "edge": ["..."]
}

Feature: ${feature}
`



  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "user", content: prompt }
    ]
  })

 return Response.json({
  output: JSON.parse(response.choices[0].message.content!)
})
}
