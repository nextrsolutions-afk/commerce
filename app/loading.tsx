export default function Loading() {
  return (
    <main className="detail-shell" aria-live="polite" aria-busy="true">
      <div className="preview-strip">NEXTR COMMERCE · DEVELOPMENT PREVIEW</div>
      <section style={{ padding: "15vh 0", textAlign: "center" }}>
        <p className="eyebrow">ONE MOMENT</p>
        <h1 style={{ fontFamily: "var(--serif)", fontWeight: 500 }}>Preparing your collection…</h1>
        <p className="detail-description">Loading the page content.</p>
      </section>
    </main>
  );
}
