import useStore from '../../store/useStore'
import { PHASES } from '../../data/buildings'

export default function InfoPanel() {
  const selectedBuilding = useStore((s) => s.selectedBuilding)
  const setSelectedBuilding = useStore((s) => s.setSelectedBuilding)

  const isOpen = !!selectedBuilding
  const phase = selectedBuilding ? PHASES[selectedBuilding.phase] : null

  return (
    <div className={`info-panel ${isOpen ? 'open' : ''}`}>
      {selectedBuilding && (
        <>
          <button
            className="info-panel-close"
            onClick={() => setSelectedBuilding(null)}
          >
            ×
          </button>

          <div
            className="info-panel-phase"
            style={{ background: phase.color }}
          >
            {phase.label} — {phase.title}
          </div>

          <h2 className="info-panel-title">{selectedBuilding.name}</h2>
          <p className="info-panel-surface">{selectedBuilding.surface}</p>
          <p className="info-panel-desc">{selectedBuilding.description}</p>

          <h3 className="info-panel-section-title">Caractéristiques</h3>
          <ul className="info-panel-list">
            {selectedBuilding.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>

          {selectedBuilding.capacity && (
            <>
              <h3 className="info-panel-section-title">Capacité</h3>
              <div className="info-panel-capacity">
                {selectedBuilding.capacity}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
