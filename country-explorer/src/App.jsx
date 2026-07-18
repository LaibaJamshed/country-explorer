import { useMemo, useState } from "react"
import { useCountries } from "./hooks/useCountries"
import { IconGlobe } from "./components/icons"
import Controls from "./components/Controls"
import LoadingGrid from "./components/LoadingGrid"
import ErrorState from "./components/ErrorState"
import CountryCard from "./components/CountryCard"

export default function App() {
  const [search, setSearch] = useState("")
  const [region, setRegion] = useState("All")

  // Demo-only switch so the error state can be shown on purpose in a
  // video walkthrough, without needing to physically go offline.
  const [simulateError, setSimulateError] = useState(false)

  const { countries, loading, error, retry } = useCountries({ simulateError })

  // Recomputed only when the inputs that affect it change — avoids
  // re-filtering 250 countries on every unrelated render.
  const filtered = useMemo(() => {
    return countries.filter((c) => {
      const matchesSearch = c.names?.common
        ?.toLowerCase()
        .includes(search.trim().toLowerCase())
      const matchesRegion = region === "All" || c.region === region
      return matchesSearch && matchesRegion
    })
  }, [countries, search, region])

  return (
    <div className="min-h-screen bg-paper font-body text-navy">
      <header className="border-b border-navy/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IconGlobe className="text-teal" />
            <span className="font-display font-semibold text-lg">Country Explorer</span>
          </div>

          {/* Demo-only control — remove this before a "real" production app */}
          <label className="flex items-center gap-2 text-xs text-navy/50 font-mono cursor-pointer">
            <input
              type="checkbox"
              checked={simulateError}
              onChange={(e) => setSimulateError(e.target.checked)}
              className="accent-rust"
            />
            Simulate error
          </label>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold">
            Every country, one search away
          </h1>
          <p className="mt-2 text-navy/60 max-w-xl">
            Live data from the REST Countries API — search by name or filter
            by region to narrow the list.
          </p>
        </div>

        <div className="mb-8">
          <Controls
            search={search}
            onSearchChange={setSearch}
            region={region}
            onRegionChange={setRegion}
          />
        </div>

        {loading && <LoadingGrid />}

        {!loading && error && <ErrorState message={error} onRetry={retry} />}

        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <p className="text-center text-navy/50 text-sm py-16">
                No countries match "{search}"{region !== "All" ? ` in ${region}` : ""}.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((c) => (
                  <CountryCard key={c.codes?.alpha_2 || c.names?.common} country={c} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
