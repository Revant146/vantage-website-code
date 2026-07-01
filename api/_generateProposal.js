class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export async function generateProposal({ clientName, bizType, service, goal }) {
  if (!clientName || !bizType || !service || !goal) {
    throw new HttpError(400, 'Please fill in all fields before generating.')
  }

  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new HttpError(500, 'Server is not configured with an OpenAI API key.')
  }

  const prompt = `You are a professional proposal writer for a creative freelancer.

Write a concise, polished client proposal based on the following brief:

Client name: ${clientName}
Business type: ${bizType}
Service requested: ${service}
Client goal: ${goal}

Write a short proposal (4–6 paragraphs) with these sections:
1. Understanding of the brief (2–3 sentences showing you understand their need)
2. Proposed approach (what you will do and why)
3. Deliverables (a short bullet list)
4. Timeline (a rough estimate)
5. Investment (leave as [PRICE TBC] — do not invent a number)
6. Next steps (one short sentence)

Keep the tone warm, confident, and professional. Do not use filler phrases or marketing speak.`

  let response
  try {
    response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }],
      }),
    })
  } catch {
    throw new HttpError(502, 'Network error reaching OpenAI — please try again.')
  }

  const data = await response.json()

  if (!response.ok) {
    throw new HttpError(response.status, data.error?.message || 'OpenAI API error — please try again.')
  }

  return data.choices?.[0]?.message?.content ?? ''
}

export { HttpError }
