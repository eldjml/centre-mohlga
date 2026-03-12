export default function VisionSection() {
  return (
    <section className="section" id="vision" style={{ background: 'var(--white)' }}>
      <div className="section-inner">
        <p className="section-label">La Vision</p>
        <h2 className="section-title">Un pont culturel méditerranéen</h2>
        <p className="section-text" style={{ marginBottom: '2rem' }}>
          Le Centre Mohlga est né d'une rencontre — celle de Mohammed et Olga, deux êtres
          qui ont incarné la possibilité d'un monde plus harmonieux. Leur héritage devient
          un espace ouvert à l'art, au partage et à la transmission.
        </p>
        <p className="section-text">
          Ici, l'art dialogue avec la mémoire. Résidences d'artistes, rencontres avec le public,
          éducation et transmission, dialogue interculturel. Chaque geste artistique devient
          un acte de gratitude envers les héritages culturels et humains.
        </p>

        {/* Image gallery */}
        <div className="vision-gallery">
          <div className="vision-gallery-main">
            <img src="/images/centre-complet.png" alt="Vue d'ensemble du Centre Mohlga" loading="lazy" />
            <div className="vision-gallery-overlay">
              <span>Vue d'ensemble — Amphithéâtre, ateliers et jardins</span>
            </div>
          </div>
          <div className="vision-gallery-side">
            <div className="vision-gallery-item">
              <img src="/images/residence-eco.png" alt="Résidence écologique" loading="lazy" />
              <div className="vision-gallery-overlay">
                <span>Vie communautaire</span>
              </div>
            </div>
            <div className="vision-gallery-item">
              <img src="/images/illustration-poetique.png" alt="Vision poétique" loading="lazy" />
              <div className="vision-gallery-overlay">
                <span>Vision poétique</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginTop: '3rem',
        }}>
          {[
            { icon: '✦', title: 'Résidences', text: 'Accueillir des créateurs du monde entier en lien avec la culture locale' },
            { icon: '◇', title: 'Transmission', text: 'Sorties scolaires, visites, ateliers jeunesse et rencontres intergénérationnelles' },
            { icon: '○', title: 'Écologie', text: 'Architecture vernaculaire, autonomie solaire, gestion de l\'eau, forêt préservée' },
            { icon: '□', title: 'Hybridation', text: 'Fab-Lab, motion capture, fabrication numérique au service de la communauté' },
            { icon: '△', title: 'Mémoire', text: 'Archives vivantes, mur des générations, héritage de Mohammed et Olga' },
          ].map((item) => (
            <div key={item.title} style={{
              padding: '1.5rem',
              background: 'var(--off-white)',
              borderRadius: '10px',
            }}>
              <div style={{
                fontSize: '1.5rem',
                color: 'var(--blue-med)',
                marginBottom: '0.75rem',
              }}>
                {item.icon}
              </div>
              <h4 style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.95rem',
                fontWeight: 600,
                marginBottom: '0.4rem',
              }}>
                {item.title}
              </h4>
              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-mid)',
                lineHeight: 1.5,
              }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
