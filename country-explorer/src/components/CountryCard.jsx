import { IconUsers } from "./icons"

function formatPopulation(n) {
  if (!n) return "—"
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

export default function CountryCard({ country }) {
 
  const name = country.names?.common ?? "Unknown"
  const capital = country.capitals?.[0]?.name ?? "No capital listed"
  const flagUrl = country.flag?.url_svg || country.flag?.url_png

  return (
    <article className="group bg-white rounded-2xl border border-navy/10 overflow-hidden hover:-translate-y-1 hover:shadow-[0_14px_36px_-18px_rgba(15,27,51,0.35)] transition-all duration-300">
      <div className="h-28 bg-paper-dim flex items-center justify-center overflow-hidden">
        {flagUrl ? (
          <img
            src={flagUrl}
            alt={country.flag?.description || `Flag of ${name}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <span className="text-xs text-navy/40 font-mono">No flag</span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-navy leading-snug">{name}</h3>
          <span className="shrink-0 text-[10px] font-mono uppercase tracking-wide bg-teal/10 text-teal px-2 py-1 rounded-full">
            {country.codes?.alpha_2}
          </span>
        </div>

        <p className="mt-1 text-sm text-navy/60">{capital}</p>

        <div className="mt-4 flex items-center justify-between text-xs text-navy/50 border-t border-dashed border-navy/15 pt-3">
          <span>{country.subregion || country.region}</span>
          <span className="flex items-center gap-1 font-mono">
            <IconUsers className="text-amber" />
            {formatPopulation(country.population)}
          </span>
        </div>
      </div>
    </article>
  )
}
