import { IconSearch } from "./icons"

const regions = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"]

export default function Controls({ search, onSearchChange, region, onRegionChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
      <div className="relative flex-1 max-w-sm">
        <IconSearch className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-navy/40" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by country name…"
          aria-label="Search countries by name"
          className="w-full bg-white border border-navy/15 rounded-full pl-11 pr-4 py-2.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {regions.map((r) => {
          const isActive = r === region
          return (
            <button
              key={r}
              onClick={() => onRegionChange(r)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                isActive
                  ? "bg-teal text-paper border-teal"
                  : "bg-transparent text-navy/70 border-navy/15 hover:border-navy/30"
              }`}
            >
              {r}
            </button>
          )
        })}
      </div>
    </div>
  )
}
