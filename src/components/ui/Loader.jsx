import { useState, useEffect } from 'react'
import useStore from '../../store/useStore'

export default function Loader() {
  const sceneLoaded = useStore((s) => s.sceneLoaded)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (sceneLoaded) {
      const timer = setTimeout(() => setVisible(false), 800)
      return () => clearTimeout(timer)
    }
  }, [sceneLoaded])

  if (!visible) return null

  return (
    <div className={`loader-container ${sceneLoaded ? 'loaded' : ''}`}>
      <div className="loader-logo">Mohlga</div>
      <div className="loader-bar-track">
        <div className="loader-bar" />
      </div>
    </div>
  )
}
