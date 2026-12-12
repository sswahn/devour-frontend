import { useContext } from 'react'
import { PhotosContext } from '../components/Providers/PhotosProvider'

function usePhotos() {
  const { photos, createPhoto } = useContext(PhotosContext)

  return { photos, createPhoto }
}

export default usePhotos
