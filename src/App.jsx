import { useState, useEffect, lazy, Suspense } from 'react'
import Navbar from './components/ui/Navbar'
import Loader from './components/ui/Loader'
import SceneControls from './components/ui/SceneControls'
import InfoPanel from './components/ui/InfoPanel'
import HeroSection from './components/sections/HeroSection'
import VisionSection from './components/sections/VisionSection'
import PhasesSection from './components/sections/PhasesSection'
import ImpactSection from './components/sections/ImpactSection'
import LocationSection from './components/sections/LocationSection'
import ContactSection from './components/sections/ContactSection'
import InvestorSection from './components/sections/InvestorSection'

const Scene = lazy(() => import('./components/3d/Scene'))

function WebGLCheck() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

function WebGLFallback() {
  return (
    <div className="webgl-fallback">
      <div>
        <h3>Exploration 3D non disponible</h3>
        <p>
          Votre navigateur ne supporte pas WebGL. Veuillez utiliser un navigateur
          moderne (Chrome, Firefox, Safari) pour profiter de l'expérience 3D interactive.
        </p>
      </div>
    </div>
  )
}

export default function App() {
  const [webglSupported, setWebglSupported] = useState(true)

  useEffect(() => {
    setWebglSupported(WebGLCheck())
  }, [])

  return (
    <>
      <Loader />
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* Vision */}
      <VisionSection />

      {/* Phases */}
      <PhasesSection />

      {/* 3D Explorer */}
      <section className="scene-section" id="explorer">
        <div className="scene-canvas-wrapper">
          {webglSupported ? (
            <Suspense
              fallback={
                <div style={{
                  height: '100vh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--blue-med)',
                  fontFamily: 'Inter, sans-serif',
                }}>
                  Chargement de la scène 3D...
                </div>
              }
            >
              <Scene />
              <SceneControls />
              <InfoPanel />
            </Suspense>
          ) : (
            <WebGLFallback />
          )}
        </div>
        <div style={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          fontSize: '0.75rem',
          color: 'var(--text-light)',
          textAlign: 'center',
          pointerEvents: 'none',
        }}>
          Cliquez sur un bâtiment pour plus d'informations &middot; Glissez pour tourner &middot; Scrollez pour zoomer
        </div>
      </section>

      {/* Investor Showcase */}
      <InvestorSection />

      {/* Impact */}
      <ImpactSection />

      {/* Location */}
      <LocationSection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <footer className="footer">
        Mohlga — Résidence Artistique Côtière en Algérie
      </footer>
    </>
  )
}
