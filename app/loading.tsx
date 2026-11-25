export default function Loading() {
  return (
    <div className="wrap route-loading" role="status" aria-live="polite">
      <span className="eyebrow">GELSONS POWER SOLUTIONS</span>
      <p>Loading your next page…</p>
      <div className="loading-skeleton" />
      <div className="loading-skeleton short" />
      <span className="sr-only">Please wait.</span>
    </div>
  );
}
