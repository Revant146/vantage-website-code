import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { generateProposal, HttpError } from './api/_generateProposal.js'

function apiDevMiddleware() {
  return {
    name: 'api-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/api/generate-proposal', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method not allowed')
          return
        }

        let body = ''
        for await (const chunk of req) body += chunk
        const payload = body ? JSON.parse(body) : {}

        res.setHeader('Content-Type', 'application/json')
        try {
          const proposal = await generateProposal(payload)
          res.statusCode = 200
          res.end(JSON.stringify({ proposal }))
        } catch (err) {
          res.statusCode = err instanceof HttpError ? err.status : 500
          res.end(JSON.stringify({ error: err.message }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // OPENAI_API_KEY has no VITE_ prefix on purpose, so Vite never inlines it into client code.
  // Load it here just for this dev-only server middleware.
  const env = loadEnv(mode, process.cwd(), '')
  if (env.OPENAI_API_KEY) process.env.OPENAI_API_KEY = env.OPENAI_API_KEY

  return {
    plugins: [react(), apiDevMiddleware()],
  }
})
