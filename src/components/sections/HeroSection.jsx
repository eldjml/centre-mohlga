export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <p className="hero-eyebrow">Mohlga &middot; Côte Oranaise, Algérie</p>
        <h1 className="hero-title">
          Mohlga
        </h1>
        <p className="hero-subtitle">
          Résidence artistique côtière face à la Méditerranée.
          Un lieu de création contemporaine, pont culturel entre les rives, laboratoire artistique ancré dans un paysage exceptionnel.
        </p>
        <a href="#explorer" className="hero-cta">
          Explorer le projet ↓
        </a>
      </div>
      <div className="hero-scroll-hint">
        <span>Découvrir</span>
        <div className="scroll-arrow" />
      </div>
    </section>
  )
}
