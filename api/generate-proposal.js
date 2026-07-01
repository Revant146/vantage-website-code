import { generateProposal, HttpError } from './_generateProposal.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const proposal = await generateProposal(req.body ?? {})
    return res.status(200).json({ proposal })
  } catch (err) {
    const status = err instanceof HttpError ? err.status : 500
    return res.status(status).json({ error: err.message })
  }
}
