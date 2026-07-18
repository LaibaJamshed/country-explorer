import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { getAllCountries } from './lib/fetchCountries.js'

function countriesApiPlugin(apiKey) {
  return {
    name: 'countries-api',
    configureServer(server) {
      server.middlewares.use('/api/countries', async (req, res) => {
        try {
          const countries = await getAllCountries(apiKey)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(countries))
        } catch (err) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: err.message || 'Upstream fetch failed' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // Reads .env / .env.local — this runs in Node (config time), not the
  // browser, so the key never ends up in client-side JS. Deliberately
  // NOT prefixed with VITE_, since VITE_-prefixed vars get exposed to
  // the browser bundle, which we don't want for a secret key.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss(), countriesApiPlugin(env.REST_COUNTRIES_API_KEY)],
  }
})
