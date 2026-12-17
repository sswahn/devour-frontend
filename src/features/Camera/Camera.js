import { useState, useRef, useEffect } from 'react'
import useOverlay from '../../hooks/useOverlay'
import useFootage from '../../hooks/useFootage'
import * as config from '../../config'
import camera from '../../utilities/camera'
import storage from '../../utilities/storage'
import TopNav from './TopNav/TopNav'
import SideNav from './SideNav/SideNav'
import BottomNav from './BottomNav/BottomNav'
import RecordButton from './RecordButton/RecordButton'
import FacingModeButton from './FacingModeButton/FacingModeButton'
import LightButton from './LightButton/LightButton'
import MuteButton from './MuteButton/MuteButton'
import ViewPort from './ViewPort/ViewPort'
import SettingsMenu from './SettingsMenu/SettingsMenu'
import styles from './Camera.module.css'

function Camera({ openEditor }) {
  const { closeOverlay } = useOverlay()
  const { footage } = useFootage()
  const [mode, setMode] = useState('off')
  const [cameraType, setCameraType] = useState('video')
  const [isExpired, setIsExpired] = useState(false)
  const [facingMode, setFacingMode] = useState(() => 
    storage.local.get(config.storage.facingMode) ?? 'environment'
  )
  const [light, setLight] = useState(false)
  const [mute, setMute] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [preferences, setPreferences] = useState(() => 
    storage.local.get(config.storage.preferences) ?? {}
  )
  const streamRef = useRef(null)
  const videoRef = useRef(null)
  const isFirstRender = useRef(true)
  let mounted = true
 
  const startCamera = async () => {
    try {
      if (isExpired) {
        return alert('Maximum video duration exceeded.')
      }
      const stream = await camera.on({ video: { facingMode: { exact: facingMode } }})
      if (!mounted) { // avoids race condition with stopCamra on unmount
        // return camera.off(stream) // turned this off for debugging fullscreen in desktop, turn back on for production
      }
      streamRef.current = stream
      videoRef.current.srcObject = stream
    } catch (error) {
      console.error('Error accessing camera. Please try again.') // display error then close overlay or recover
      throw error
      // stopCamera()
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      camera.off(streamRef.current) 
      videoRef.current.srcObject = null
      streamRef.current = null
    }
  }

  const closeCamera = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
    }
    stopCamera()
    closeOverlay() 
  }

  const getPreferences = () => {
    // display dynamiccally. ex. torch, faceMode, etc.
    /*
      - capabilities: Determines which settings and values can be offered.
      - settings: Determines what the camera is currently doing.
      - preferences: Remembers what the user wants.

      // Hardware capabilities
      const capabilities = camera.getCapabilities(stream)
      
      // Current hardware settings
      const settings = camera.getSettings(stream)
      
      // User preferences
      const preferences = storage.local.get(config.storage.camera)

      const applyConstraints = async (stream, constraints) => {
        const track = stream.getVideoTracks()[0]
      
        await track.applyConstraints(constraints)
      
        return track.getSettings()
      }

      await applyConstraints(streamRef.current, {
        frameRate: { ideal: 30, max: 30 },
        width: { ideal: 720 },
        height: { ideal: 1280 }
      })

      One important detail: ideal and max are requests, not guarantees. Always read getSettings() afterward to see what was actually applied.
    */

 
    const capabilities = camera.getCapabilities(streamRef.current)
    const settings = camera.getSettings(streamRef.current)
    console.log('camera capabilities', capabilities)
    console.log('camera settings', settings)
  }

  const toggleFacingMode = () => {
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment')
  }

  const toggleLight = () => {
    setLight(prev => {
      const light = !prev
      light ? camera.dark(streamRef.current) : camera.light(streamRef.current)
      return light
    })
  }

  const toggleMute = () => {
    setMute(prev => {
      const mute = !prev
      mute ? camera.mute(streamRef.current) : camera.unmute(streamRef.current)
      return mute
    })
  }

  const openMenu = id => {
    setActiveMenu(id)
  }

  const next = () => {
    /*
    if (footage.length === 0) {
      return alert('Must record video footage to continue.')
    } 
    */
    stopCamera()
    openEditor()
  }

  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      stopCamera()
    }
  }
  
  const onPageHide = () => {
    stopCamera()
  }
  
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    stopCamera()
    startCamera()
  }, [facingMode])

  useEffect(() => {
    if (isExpired) {
      stopCamera()
    }
  }, [isExpired])
  
  useEffect(() => {
    if (!streamRef.current) {
      startCamera()
    }
    return () => {
      mounted = false
      stopCamera()
    }
  }, [])

  useEffect(() => {
    document.addEventListener('visibilitychange', onVisibilityChange) // 1. Fires when switching tabs, minimizing the browser, or locking the phone
    window.addEventListener('pagehide', onPageHide) // 2. Fires reliably on iOS Safari when navigating away or entering bfcache
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('pagehide', onPageHide)
    }
  }, [onVisibilityChange, onPageHide])

  useEffect(() => {
    storage.local.set(config.storage.facingMode, facingMode)
  }, [facingMode])

  useEffect(() => {
    storage.local.set(config.storage.preferences, preferences)
  }, [preferences])
  
  return (
    <section className={styles.camera}>
      <TopNav closeCamera={closeCamera} mode={mode} setIsExpired={setIsExpired} toggleLight={toggleLight} openMenu={openMenu} />
      <SideNav cameraType={cameraType} setCameraType={setCameraType} openEditor={next} />
      <FacingModeButton facingMode={facingMode} toggleFacingMode={toggleFacingMode} />
      <LightButton light={light} toggleLight={toggleLight} />
      <MuteButton mute={mute} toggleMute={toggleMute} />
      <ViewPort videoRef={videoRef} />
      <RecordButton cameraType={cameraType} mode={mode} setMode={setMode} streamRef={streamRef} isExpired={isExpired} />
      {activeMenu === 'settingsMenu' && <SettingsMenu capabilities={capabilities} setCapabilities={setCapabilities} />}
       <BottomNav
         facingMode={facingMode} 
         light={light} 
         mute={mute} 
         cameraType={cameraType} 
         mode={mode} 
         streamRef={streamRef} 
         isExpired={isExpired}
         toggleFacingMode={toggleFacingMode}
         toggleLight={toggleLight}
         toggleMute={toggleMute}
         setMode={setMode} 
         setCameraType={setCameraType} 
         openEditor={next}
       />
    </section>
  )
}

export default Camera
