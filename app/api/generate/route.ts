import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req: Request) {
  const { feature } = await req.json()

  const prompt = `
Act as a senior QA engineer.
Generate structured test cases including:
Scenarios, Steps, Expected Results, Priority, Positive, Negative, Edge cases.

Feature: ${feature}
`

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "user", content: prompt }
    ]
  })

  return Response.json({
    output: response.choices[0].message.content
  })
}
