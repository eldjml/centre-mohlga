export default function LocationSection() {
  return (
    <section className="section" id="location">
      <div className="section-inner">
        <p className="section-label">Localisation</p>
        <h2 className="section-title">Côte oranaise, Algérie</h2>
        <p className="section-text">
          Un terrain de 3 à 5 hectares en bord de Méditerranée, à proximité d'Oran —
          la deuxième ville d'Algérie, riche d'un patrimoine culturel exceptionnel.
        </p>

        <div className="location-grid">
          <div className="location-map-placeholder">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ opacity: 0.8 }}>
              <circle cx="40" cy="35" r="8" stroke="white" strokeWidth="2" fill="none" />
              <path d="M40 43 L40 55" stroke="white" strokeWidth="2" />
              <circle cx="40" cy="35" r="3" fill="white" />
              <text x="40" y="70" textAnchor="middle" fill="white" fontSize="8" fontFamily="Inter">ORAN, ALGÉRIE</text>
            </svg>
            <p style={{ position: 'relative', zIndex: 1, marginTop: '0.5rem', fontSize: '0.85rem', opacity: 0.9 }}>
              35°41′N 0°38′W — Côte méditerranéenne
            </p>
          </div>

          <div className="location-details">
            {[
              {
                icon: '⬡',
                title: 'Terrain côtier',
                text: '3–5 hectares constructibles avec accès direct ou proche de la mer. Légèrement isolé pour la tranquillité créative.',
              },
              {
                icon: '◇',
                title: 'Proximité d\'Oran',
                text: 'Accessible depuis la ville tout en offrant un cadre naturel préservé. Zones cibles : Aïn El Turk, Bousfer, El Ançor.',
              },
              {
                icon: '△',
                title: 'Climat méditerranéen',
                text: 'Ensoleillement généreux toute l\'année, brises marines, lumière exceptionnelle pour la création artistique.',
              },
              {
                icon: '○',
                title: 'Paysage',
                text: 'Vue Méditerranée, relief côtier, végétation locale. Intégration paysagère au cœur du projet architectural.',
              },
            ].map((item) => (
              <div key={item.title} className="location-detail">
                <div className="location-detail-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
