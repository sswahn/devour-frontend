import { useState, createContext, useEffect } from 'react'
import * as config from '../../config'
import storage from '../../utilities/storage'

const PhotosContext = createContext(null)

function PhotosProvider({ children }) {
  const [photos, setPhotos] = useState([])
  const [isHydrated, setIsHydrated] = useState(false)

  const createPhoto = data => {
    setPhotos(prev => [ ...prev, data ])
  }
  
  const deletePhoto = id => {
    setPhotos(prev => prev.filter(caption =>
      caption.id !== id 
    ))
  }

  useEffect(() => {
    const stored = storage.local.get(config.storage.photos)
    if (stored !== null) {
      setPhotos(stored)
      setIsHydrated(true)
    }
  }, [])
  
  useEffect(() => {
    if (!isHydrated) {
      return
    }
    storage.local.set(config.storage.photos, photos)
  }, [photos, isHydrated])
  
  return (
    <PhotosContext.Provider value={{ photos, createPhoto, deletePhoto }}>
      {children}
    </PhotosContext.Provider>
  )
}

export { PhotosContext, PhotosProvider }
