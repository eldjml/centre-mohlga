import { PHASES } from '../../data/buildings'

function ImageCard({ title, subtitle, items, image }) {
  return (
    <div style={{
      borderRadius: '16px',
      overflow: 'hidden',
      position: 'relative',
      minHeight: '380px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
    }}>
      <img
        src={image}
        alt={title}
        loading="lazy"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.05) 100%)',
      }} />
      <div style={{ position: 'relative', padding: '2rem', color: 'white' }}>
        <h3 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '1.5rem',
          marginBottom: '0.3rem',
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: '0.82rem',
          opacity: 0.85,
          marginBottom: '0.8rem',
        }}>
          {subtitle}
        </p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          {items.map((item, i) => (
            <li key={i} style={{
              fontSize: '0.78rem',
              opacity: 0.9,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'white', flexShrink: 0 }} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function TimelinePhase({ phase, number, isLast }) {
  return (
    <div style={{
      display: 'flex',
      gap: '1.5rem',
      alignItems: 'flex-start',
      position: 'relative',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flexShrink: 0,
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: phase.color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 700,
          fontSize: '0.9rem',
          zIndex: 1,
        }}>
          {number}
        </div>
        {!isLast && (
          <div style={{
            width: '2px',
            height: '80px',
            background: `linear-gradient(${phase.color}, var(--sand))`,
            marginTop: '-2px',
          }} />
        )}
      </div>
      <div style={{ paddingBottom: isLast ? 0 : '2rem' }}>
        <h4 style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '1.2rem',
          marginBottom: '0.3rem',
        }}>
          {phase.title}
        </h4>
        <p style={{
          fontSize: '0.8rem',
          color: 'var(--text-light)',
          marginBottom: '0.5rem',
        }}>
          Durée : {phase.duration}
        </p>
        <p style={{
          fontSize: '0.88rem',
          color: 'var(--text-mid)',
          lineHeight: 1.6,
        }}>
          {phase.description}
        </p>
      </div>
    </div>
  )
}

export default function InvestorSection() {
  return (
    <section className="section" id="investir" style={{ background: 'var(--off-white)' }}>
      <div className="section-inner">
        <p className="section-label">Investisseurs & Partenaires</p>
        <h2 className="section-title">Un héritage vivant</h2>
        <p className="section-text" style={{ marginBottom: '3rem' }}>
          Le Centre Mohlga est né de la rencontre de Mohammed et Olga — un héritage d'interculturalité
          et d'harmonie. Un espace où l'art dialogue avec la mémoire, où chaque création s'inscrit
          dans une continuité vivante entre les générations.
        </p>

        {/* Hero image */}
        <div style={{
          borderRadius: '16px',
          overflow: 'hidden',
          marginBottom: '3rem',
          position: 'relative',
          maxHeight: '420px',
        }}>
          <img
            src="/images/vue-aerienne.png"
            alt="Vue aérienne du Centre Mohlga"
            loading="lazy"
            style={{
              width: '100%',
              height: '420px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(13,61,86,0.6) 0%, transparent 60%)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '2rem',
            left: '2rem',
            right: '2rem',
            color: 'white',
          }}>
            <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', opacity: 0.8, marginBottom: '0.5rem' }}>
              Vision d'ensemble
            </p>
            <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
              3 à 5 hectares face à la Méditerranée
            </h3>
          </div>
        </div>

        {/* Visual gallery grid */}
        <div className="inv-gallery">
          <ImageCard
            title="Architecture Hassan Fathy"
            subtitle="Voûtes, coupoles, terre stabilisée et pierre locale"
            items={[
              'Murs en terre stabilisée et pierre locale',
              'Voûtes et coupoles monumentales',
              'Patios intérieurs, ventilation naturelle',
              'Enduits chaux, teintes sable et ocre',
            ]}
            image="/images/architecture.png"
          />
          <ImageCard
            title="Jardins & Verger"
            subtitle="Oliviers, figuiers, grenadiers, caroubiers"
            items={[
              'Verger 30–40 arbres méditerranéens',
              'Potager pédagogique collectif',
              'Clairière rituelle pour cérémonies',
              'Sentiers écologiques avec panneaux poétiques',
            ]}
            image="/images/jardin.png"
          />
          <ImageCard
            title="Studio de Danse"
            subtitle="80–100 m², hauteur 5 m, motion capture"
            items={[
              'Sol bois/pierre polie avec amorti naturel',
              'Projections immersives et motion capture',
              'Résidences chorégraphiques internationales',
              'Fusion danse et technologies numériques',
            ]}
            image="/images/studio-danse.png"
          />
          <ImageCard
            title="Fab-Lab Numérique"
            subtitle="Imprimantes 3D, découpe laser, création digitale"
            items={[
              'Atelier partagé ouvert à la communauté',
              'Impression 3D et fabrication numérique',
              'Création artistique et modélisation',
              'Pont entre tradition et innovation',
            ]}
            image="/images/fablab.png"
          />
        </div>

        {/* Second row of images */}
        <div className="inv-gallery" style={{ marginTop: '1.5rem' }}>
          <ImageCard
            title="Communauté & Festival"
            subtitle="Festival annuel 70–100 personnes"
            items={[
              'Résidences croisées algériens/internationaux',
              'Festival saisonnier art, danse, projections',
              'Tables rondes intergénérationnelles',
              'Restitutions publiques et ateliers ouverts',
            ]}
            image="/images/festival.png"
          />
          <ImageCard
            title="Salle de Médiation"
            subtitle="Espace semi-circulaire de transmission"
            items={[
              'Rencontres intergénérationnelles',
              'Bibliothèque multimédia',
              'Témoignages filmés des aînés',
              'Ateliers pédagogiques et projections',
            ]}
            image="/images/mediation.png"
          />
          <ImageCard
            title="Vie Collective"
            subtitle="Un village poétique de passage et de rencontre"
            items={[
              '12–15 résidents simultanés',
              'Grande cuisine collective et terrasse',
              'Salle commune modulable 50–60 m²',
              'Amphithéâtre en plein air 70 places',
            ]}
            image="/images/communaute.png"
          />
          <ImageCard
            title="Sanctuaire Artistique"
            subtitle="Art, mémoire et technologie en harmonie"
            items={[
              'Archives vivantes des résidences',
              'Mur de mémoire des générations',
              'Plateforme de diffusion en ligne',
              'Autonomie solaire 10–12 kW',
            ]}
            image="/images/sanctuaire.png"
          />
        </div>

        {/* Key figures banner */}
        <div className="inv-figures" style={{
          background: 'linear-gradient(135deg, var(--blue-deep), var(--blue-med))',
          borderRadius: '16px',
          padding: '3rem',
          marginTop: '3rem',
          marginBottom: '4rem',
        }}>
          {[
            { val: '3-5', unit: 'hectares', label: 'Terrain côtier' },
            { val: '15', unit: 'résidents', label: 'Capacité Phase 3–4' },
            { val: '4', unit: 'phases', label: 'Développement progressif' },
            { val: '70', unit: 'places', label: 'Amphithéâtre' },
            { val: '12kW', unit: 'solaire', label: 'Autonomie énergétique' },
          ].map((item) => (
            <div key={item.label}>
              <div style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.2rem',
                fontWeight: 700,
                lineHeight: 1,
              }}>
                {item.val}
              </div>
              <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '0.2rem' }}>
                {item.unit}
              </div>
              <div style={{ fontSize: '0.7rem', opacity: 0.5, marginTop: '0.3rem' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Two column: timeline + strengths */}
        <div className="inv-columns">
          {/* Timeline */}
          <div>
            <h3 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--text-light)',
              marginBottom: '2rem',
            }}>
              Développement progressif
            </h3>
            {Object.entries(PHASES).map(([num, phase], i, arr) => (
              <TimelinePhase
                key={num}
                phase={phase}
                number={num}
                isLast={i === arr.length - 1}
              />
            ))}
          </div>

          {/* Strengths */}
          <div>
            <h3 style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--text-light)',
              marginBottom: '2rem',
            }}>
              Pourquoi Mohlga
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                {
                  title: 'Un héritage vivant',
                  text: 'Né de la rencontre de Mohammed et Olga. L\'art dialogue avec la mémoire, chaque création s\'inscrit dans une continuité entre les générations.',
                  color: 'var(--terra-cotta)',
                },
                {
                  title: 'Développement organique',
                  text: 'Chaque phase est autonome et génère ses propres retombées. Pas de dépendance à un financement massif initial.',
                  color: 'var(--phase1)',
                },
                {
                  title: 'Architecture vernaculaire',
                  text: 'Inspirée de Hassan Fathy. Terre stabilisée, voûtes et coupoles, patios intérieurs. Panneaux solaires, récupération d\'eau, ventilation naturelle.',
                  color: 'var(--blue-med)',
                },
                {
                  title: 'Hybridation & Médiation',
                  text: 'Fab-Lab, studio multimédia, salle de médiation. La tradition rencontre l\'innovation. Technologie sobre au service de la communauté.',
                  color: '#9B7DB8',
                },
                {
                  title: 'Transmission intergénérationnelle',
                  text: 'Les aînés apportent mémoire et récits, les jeunes manipulent les outils numériques. Un lieu d\'échanges horizontaux entre cultures et générations.',
                  color: 'var(--green-veg)',
                },
              ].map((item) => (
                <div key={item.title} style={{
                  padding: '1.5rem',
                  background: 'var(--white)',
                  borderRadius: '10px',
                  borderLeft: `4px solid ${item.color}`,
                  boxShadow: 'var(--shadow)',
                }}>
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
                    lineHeight: 1.6,
                  }}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision panoramic banner with image */}
        <div style={{
          marginTop: '4rem',
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <img
            src="/images/vision-poetique.png"
            alt="Vision poétique du Centre Mohlga"
            loading="lazy"
            style={{
              width: '100%',
              height: '380px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(13,61,86,0.8) 0%, rgba(13,61,86,0.3) 50%, rgba(13,61,86,0.1) 100%)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '3rem',
            color: 'white',
            textAlign: 'center',
          }}>
            <p style={{
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              opacity: 0.8,
              marginBottom: '0.8rem',
            }}>
              Après la Phase 4
            </p>
            <h3 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(1.3rem, 3vw, 2rem)',
              marginBottom: '0.8rem',
            }}>
              Un village poétique où l'art, la mémoire et la technologie cohabitent
            </h3>
            <p style={{
              fontSize: '0.9rem',
              opacity: 0.85,
              maxWidth: '650px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}>
              Un lieu de passage et de rencontre. 15 artistes du monde entier vivent, créent et partagent
              face à la Méditerranée — entre voûtes ancestrales et outils numériques.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
