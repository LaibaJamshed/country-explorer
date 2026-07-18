// Shared by both the Vite dev middleware (vite.config.js) and the
// Vercel serverless function (api/countries.js), so dev and production
// run identical logic.
//
// REST Countries v3.1 (and v1–v4) were deprecated. v5 is the current
// stable version and requires an API key, sent as an
// `Authorization: Bearer` header. That key is read from an environment
// variable here and never reaches the browser — the browser only ever
// calls our own same-origin /api/countries endpoint.
//
// v5's /countries/v5 endpoint is paginated (max 100 per page on the
// free plan, ~249 countries total), so this loops through pages until
// the API reports there's nothing left (`data.meta.more === false`).

const BASE_URL = "https://api.restcountries.com/countries/v5"
const PAGE_SIZE = 100 // max allowed on the free plan

// Only request the fields the UI actually renders — smaller payload,
// and one clear place to add more later (see the Field reference at
// restcountries.com/docs/countries#field-reference for everything
// else available).
const RESPONSE_FIELDS = [
  "names.common",
  "capitals",
  "region",
  "subregion",
  "population",
  "flag.emoji",
  "flag.url_svg",
  "flag.url_png",
  "flag.description",
  "codes.alpha_2",
].join(",")

export async function getAllCountries(apiKey) {
  if (!apiKey) {
    throw new Error(
      "Missing REST_COUNTRIES_API_KEY. Add it to your .env file (dev) or your Vercel project's Environment Variables (production)."
    )
  }

  const all = []
  let offset = 0

  // Safety cap so a misbehaving API can't loop forever.
  for (let page = 0; page < 10; page++) {
    const url = `${BASE_URL}?limit=${PAGE_SIZE}&offset=${offset}&response_fields=${RESPONSE_FIELDS}`
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${apiKey}` },
    })

    if (!response.ok) {
      const body = await response.json().catch(() => null)
      const message =
        body?.errors?.[0]?.message || `Request failed with status ${response.status}`
      throw new Error(message)
    }

    const body = await response.json()
    const objects = body?.data?.objects ?? []
    all.push(...objects)

    if (!body?.data?.meta?.more) break
    offset += PAGE_SIZE
  }

  return all
}
