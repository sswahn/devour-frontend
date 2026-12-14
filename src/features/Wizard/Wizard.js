import { useState, useEffect, lazy, Suspense } from 'react'
import { FootageProvider } from '../../components/Providers/FootageProvider'
import { PhotosProvider } from '../../components/Providers/PhotosProvider'
import { CompositionProvider } from '../../components/Providers/CompositionProvider'
import { SidecarProvider } from '../../components/Providers/SidecarProvider'
import Camera from '../Camera/Camera'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import usePrefetch from '../../hooks/usePrefetch'
const loadEditor = () => import('../Editor/Editor')
const loadPublisher = () => import('../Publisher/Publisher')
const Editor = lazy(loadEditor)
const Publisher = lazy(loadPublisher)
import styles from './Wizard.module.css'

const LOADERS = {
  camera: loadEditor,
  editor: loadPublisher
}

function Wizard() {
  const [overlay, setOverlay] = useState('camera')
  
  usePrefetch(LOADERS[overlay])
    
  const openCamera = () => {
    setOverlay('camera')
  }

  const openEditor = () => {
    setOverlay('editor')
  }

  const openPreview = () => {
    setOverlay('preview')
  }

  const openPublisher = () => {
    setOverlay('publisher')
  }
  
  return (
    <section className={styles.wizard}>
      <FootageProvider>
        <PhotosProvider>
          <CompositionProvider>
            <SidecarProvider>
              {overlay === 'camera' && <Camera openEditor={openEditor} />}
              <Suspense fallback={<LoadingSpinner />}>
                {overlay === 'editor' && <Editor openCamera={openCamera} openPublisher={openPublisher} />}
                {overlay === 'publisher' && <Publisher openEditor={openEditor} />} 
              </Suspense>
            </SidecarProvider>
          </CompositionProvider>
        </PhotosProvider>
      </FootageProvider>
    </section>
  )
}

export default Wizard
