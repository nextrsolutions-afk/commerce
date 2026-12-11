export default function NotFound() {
  return (
    <main className="detail-shell">
      <div className="preview-strip">NEXTR COMMERCE · DEVELOPMENT PREVIEW</div>
      <section className="review-modal" style={{ margin: "12vh auto", maxWidth: 520 }}>
        <p className="eyebrow">404 · NOT FOUND</p>
        <h1 style={{ fontFamily: "var(--serif)", fontWeight: 500 }}>This page isn’t here.</h1>
        <p className="detail-description">The item may have moved, or this address may be incorrect.</p>
        <a className="dark-button" href="/">Return to the collection ↗</a>
      </section>
    </main>
  );
}
