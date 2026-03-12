export default function ContactSection() {
  return (
    <section className="section cta-section" id="contact">
      <div className="section-inner" style={{ textAlign: 'center' }}>
        <p className="section-label">Prochaines étapes</p>
        <h2 className="section-title">Rejoignez Mohlga</h2>
        <p className="section-text" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          Mohlga cherche des partenaires, investisseurs et institutions culturelles
          partageant la vision d'un espace de création unique en Méditerranée.
          Chaque phase peut attirer de nouveaux financements et collaborations.
        </p>
        <div className="cta-buttons">
          <a href="mailto:info@eliasdjemil.com" className="cta-btn cta-btn-primary">
            Nous contacter
          </a>
          <a href="#phases" className="cta-btn cta-btn-secondary">
            Revoir les phases
          </a>
        </div>
      </div>
    </section>
  )
}
