// Skeleton cards mimic the real card layout, so the page doesn't
// "jump" once real data replaces them — a small detail that makes
// loading states feel intentional rather than accidental.
export default function LoadingGrid({ count = 8 }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      role="status"
      aria-live="polite"
      aria-label="Loading countries"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-navy/10 p-5 animate-pulse-soft"
        >
          <div className="h-24 rounded-lg bg-paper-dim mb-4" />
          <div className="h-4 w-2/3 rounded bg-paper-dim mb-2" />
          <div className="h-3 w-1/3 rounded bg-paper-dim mb-4" />
          <div className="h-3 w-full rounded bg-paper-dim" />
        </div>
      ))}
      <span className="sr-only">Loading countries…</span>
    </div>
  )
}
