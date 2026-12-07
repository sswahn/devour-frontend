import { useState, createContext, useEffect } from 'react'
import * as config from '../../config'
import storage from '../../utilities/storage'

// might need to come up with better names for this data

const EditorContext = createContext(null)

function EditorProvider({ children }) {
  const [overlays, setOverlays] = useState([])
  const [isHydrated, setIsHydrated] = useState(false)

  const createOverlay = data => {
    setOverlays(prev => [ ...prev, data ])
  }
  
  const updateOverlay = (id, data) => {
    setOverlays(prev => prev.map(overlay =>
      overlay.id === id ? { ...overlay, ...data } : overlay
    ))
  }
  
  const deleteOverlay = id => {
    setOverlays(prev => prev.filter(overlay =>
      overlay.id !== id 
    ))
  }

  useEffect(() => {
    const stored = storage.local.get(config.storage.overlays)
    if (stored !== null) {
      setOverlays(stored)
      setIsHydrated(true)
    }
  }, [])
  
  useEffect(() => {
    if (!isHydrated) {
      return
    }
    storage.local.set(config.storage.overlays, edits)
  }, [overlays, isHydrated])
  
  return (
    <EditorContext.Provider value={{ overlays, createOverlay, updateOverlay, deleteOverlay }}>
      {children}
    </EditorContext.Provider>
  )
}

export { EditorContext, EditorProvider }
