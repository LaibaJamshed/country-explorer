import { getAllCountries } from "../lib/fetchCountries.js"

// This becomes a real serverless function once deployed on Vercel
// (any file under /api/ is auto-detected — no config needed). It runs
// the exact same logic as the Vite dev middleware, so behavior matches
// between `npm run dev` and the live deployment.
export default async function handler(req, res) {
  try {
    const countries = await getAllCountries(process.env.REST_COUNTRIES_API_KEY)
    res.status(200).json(countries)
  } catch (err) {
    res.status(502).json({ error: err.message || "Upstream fetch failed" })
  }
}
