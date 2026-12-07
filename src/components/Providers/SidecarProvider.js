import { useState, createContext, useEffect } from 'react'
import * as config from '../../config'
import storage from '../../utilities/storage'

const SidecarContext = createContext(null)

function SidecarProvider({ children }) {
  const [data, setData] = useState([])
  const [isHydrated, setIsHydrated] = useState(false)

  const createSidecarData = obj => {
    setData(prev => [ ...prev, obj ])
  }
  
  const updateSidecarData = (id, obj) => {
    setData(prev => prev.map(item =>
      item.id === id ? { ...item, ...obj } : item
    ))
  }
  
  const deleteSidecarData = id => {
    setData(prev => prev.filter(item =>
      item.id !== id 
    ))
  }

  useEffect(() => {
    const stored = storage.local.get(config.storage.sidecars)
    if (stored !== null) {
      setData(stored)
      setIsHydrated(true)
    }
  }, [])
  
  useEffect(() => {
    if (!isHydrated) {
      return
    }
    storage.local.set(config.storage.sidecars, data)
  }, [data, isHydrated])
  
  return (
    <SidecarContext.Provider value={{ data, createSidecarData, updateSidecarData, deleteSidecarData }}>
      {children}
    </SidecarContext.Provider>
  )
}

export { SidecarContext, SidecarProvider }
