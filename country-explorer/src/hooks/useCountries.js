import { useEffect, useState } from "react"

// The actual REST Countries v5 request (auth, pagination, field
// selection) happens server-side in lib/fetchCountries.js — used by
// both the Vite dev middleware (vite.config.js) and the Vercel
// serverless function (api/countries.js). This hook just calls our
// own same-origin endpoint and never sees the API key.
const API_URL = "/api/countries"

/**
 * Encapsulates the three-state data-fetching pattern:
 *   loading -> error -> success
 * Every component that fetches data follows this same shape, so it's
 * worth understanding this hook rather than just copying it.
 */
export function useCountries({ simulateError = false } = {}) {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // Bumping this number forces the effect below to re-run — that's
  // how the "Try again" button on the error screen works.
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Guards against setting state after the component has unmounted
    // (e.g. if the user navigates away mid-fetch).
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)

      try {
        // A manual "simulate error" switch — lets you demo the error
        // state on purpose for your video, without needing to actually
        // go offline or find a broken URL.
        if (simulateError) {
          throw new Error("Simulated network failure (demo mode)")
        }

        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}`)
        }

        const data = await response.json()

        if (!cancelled) {
          setCountries(data)
        }
      } catch (err) {
        if (!cancelled) {
          // err.message is a normal JS Error message. A failed fetch()
          // itself (e.g. genuinely offline) throws "Failed to fetch",
          // which we turn into something more human below.
          const friendly =
            err.message === "Failed to fetch"
              ? "Couldn't reach the server. Check your connection and try again."
              : err.message
          setError(friendly)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [attempt, simulateError])

  return {
    countries,
    loading,
    error,
    retry: () => setAttempt((a) => a + 1),
  }
}
