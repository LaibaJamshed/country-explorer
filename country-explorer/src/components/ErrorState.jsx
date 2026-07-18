import { IconAlert, IconRefresh } from "./icons"

export default function ErrorState({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="max-w-md mx-auto text-center bg-white border border-rust/20 rounded-2xl px-8 py-12"
    >
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-rust/10 text-rust mb-4">
        <IconAlert />
      </div>
      <h3 className="font-display font-semibold text-lg text-navy">
        We couldn't load the countries
      </h3>
      <p className="mt-2 text-sm text-navy/60">{message}</p>
      <button
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 bg-navy text-paper font-medium px-5 py-2.5 rounded-full hover:bg-navy-deep transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        <IconRefresh />
        Try again
      </button>
    </div>
  )
}
