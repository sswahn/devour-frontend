import { useState, createContext, useEffect } from 'react'
import * as config from '../../config'
import database from '../../utilities/database'

const PhotosContext = createContext(null)

function PhotosProvider({ children }) {
  const [photos, setPhotos] = useState([])
  const [isHydrated, setIsHydrated] = useState(false)

  const createPhoto = obj => {
    setPhotos(prev => [ ...prev, obj ])
  }

  useEffect(() => {
    const hydrate = async () => {
      const data = await database().get(config.storage.photos)
      if (data?.photos.length > 0) {
        setPhotos(data.photos)
        setIsHydrated(true)
      }
    }
    hydrate()
  }, [])
  
  useEffect(() => {
    if (!isHydrated) {
      return
    }
    database().put({ id: config.storage.photos, photos })
  }, [photos, isHydrated])
  
  return (
    <PhotosContext.Provider value={{ photos, createPhoto }}>
      {children}
    </PhotosContext.Provider>
  )
}

export { PhotosContext, PhotosProvider }
