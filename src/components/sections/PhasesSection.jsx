import { PHASES } from '../../data/buildings'

const PHASE_DETAILS = {
  1: {
    highlights: [
      'Maison fondatrice ≈150 m², style Hassan Fathy',
      'Terrain côtier 3–5 ha, oliviers, figuiers, cyprès',
      'Terrasse et pergola face mer',
      'Autonomie eau + solaire 2–3 kW',
      'Accueil ponctuel 1–2 artistes',
    ],
  },
  2: {
    highlights: [
      'Salle polyvalente voûtée 50–60 m²',
      '2–3 chambres en terre et pierre locale',
      'Amphithéâtre naturel 30–40 places',
      'Cuisine commune + terrasse 35–40 m²',
      'Mur de mémoire et sentiers pédagogiques',
    ],
  },
  3: {
    highlights: [
      'Studio de danse 80–100 m², hauteur 4,5 m',
      'Hébergement étendu 10–12 chambres',
      'Amphithéâtre élargi 50–70 places',
      'Clairière rituelle, verger 30–40 arbres',
      'Festival saisonnier 70–100 personnes',
    ],
  },
  4: {
    highlights: [
      'Fab-Lab / Laboratoire créatif 30–40 m²',
      'Studio danse multimédia avec motion capture',
      'Salle de médiation semi-circulaire',
      'Archives vivantes numériques',
      'Résidences croisées et festival de transmission',
    ],
  },
}

export default function PhasesSection() {
  return (
    <section className="section" id="phases">
      <div className="section-inner">
        <p className="section-label">Développement</p>
        <h2 className="section-title">Quatre phases, une vision</h2>
        <p className="section-text">
          Un développement progressif et organique, s'adaptant aux opportunités et contraintes
          locales tout en construisant une réputation solide.
        </p>

        <div className="phases-grid">
          {Object.entries(PHASES).map(([num, phase]) => (
            <div
              key={num}
              className="phase-card"
              style={{ borderTopColor: phase.color }}
            >
              <div className="phase-card-number" style={{ color: phase.color }}>
                0{num}
              </div>
              <h3 className="phase-card-title">{phase.title}</h3>
              <p className="phase-card-duration">Durée : {phase.duration}</p>
              <p className="phase-card-text">{phase.description}</p>
              <ul style={{
                listStyle: 'none',
                marginTop: '1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
              }}>
                {PHASE_DETAILS[num].highlights.map((h, i) => (
                  <li key={i} style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-mid)',
                    display: 'flex',
                    gap: '0.4rem',
                    alignItems: 'flex-start',
                  }}>
                    <span style={{ color: phase.color, flexShrink: 0 }}>—</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
