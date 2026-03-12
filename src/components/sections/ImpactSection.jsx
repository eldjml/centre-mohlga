import { IMPACT_STATS } from '../../data/buildings'

export default function ImpactSection() {
  return (
    <section className="section" id="impact" style={{ background: 'var(--white)' }}>
      <div className="section-inner">
        <p className="section-label">Retombées</p>
        <h2 className="section-title">Impact et rayonnement</h2>
        <p className="section-text">
          La résidence génère des retombées culturelles, économiques et sociales
          croissantes à chaque phase de développement.
        </p>

        <div className="impact-grid">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.label} className="impact-card">
              <div className="impact-value">{stat.value}</div>
              <div className="impact-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="impact-bullets">
          {[
            {
              icon: '◎',
              title: 'Rayonnement artistique',
              text: 'Reconnaissance nationale puis internationale, réseau avec d\'autres résidences mondiales.',
            },
            {
              icon: '◈',
              title: 'Impact local',
              text: 'Emplois créés, artisans locaux mobilisés, développement culturel et touristique de la région.',
            },
            {
              icon: '◉',
              title: 'Innovation',
              text: 'Modèle d\'écologie et de création numérique en Méditerranée, plateforme de diffusion en ligne.',
            },
            {
              icon: '◆',
              title: 'Communauté',
              text: 'Création d\'une communauté locale et mondiale autour du projet, échanges interculturels durables.',
            },
          ].map((item) => (
            <div key={item.title} className="impact-bullet">
              <div className="impact-bullet-icon">{item.icon}</div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
