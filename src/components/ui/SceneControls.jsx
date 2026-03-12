import useStore from '../../store/useStore'
import { PHASES } from '../../data/buildings'

export default function SceneControls() {
  const viewMode = useStore((s) => s.viewMode)
  const toggleViewMode = useStore((s) => s.toggleViewMode)
  const activePhases = useStore((s) => s.activePhases)
  const togglePhase = useStore((s) => s.togglePhase)

  return (
    <div className="scene-controls">
      {/* View mode toggle */}
      <div className="view-toggle">
        <button
          className={viewMode === 'realistic' ? 'active' : ''}
          onClick={() => viewMode !== 'realistic' && toggleViewMode()}
        >
          Vue Réaliste
        </button>
        <button
          className={viewMode === 'conceptual' ? 'active' : ''}
          onClick={() => viewMode !== 'conceptual' && toggleViewMode()}
        >
          Vue Conceptuelle
        </button>
      </div>

      {/* Phase filters */}
      <div className="phase-controls">
        <div className="phase-controls-title">Phases</div>
        {Object.entries(PHASES).map(([num, phase]) => {
          const phaseNum = Number(num)
          const isActive = activePhases.includes(phaseNum)
          return (
            <button
              key={num}
              className={`phase-btn ${isActive ? 'active' : ''}`}
              onClick={() => togglePhase(phaseNum)}
              style={{ color: isActive ? phase.color : undefined }}
            >
              <span
                className="phase-dot"
                style={{ borderColor: phase.color, background: isActive ? phase.color : 'transparent' }}
              />
              Phase {num}
            </button>
          )
        })}
      </div>
    </div>
  )
}
