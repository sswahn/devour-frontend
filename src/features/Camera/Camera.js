import { useState, useRef, useEffect } from 'react'
import * as config from '../../config'
import useOverlay from '../../hooks/useOverlay'
import useFootage from '../../hooks/useFootage'
import camera from '../../utilities/camera'
import storage from '../../utilities/storage'
import TopNav from './TopNav/TopNav'
import BottomNav from './BottomNav/BottomNav'
import ViewPort from './ViewPort/ViewPort'
import SettingsMenu from './SettingsMenu/SettingsMenu'
import GridlinesOverlay from './GridlinesOverlay/GridlinesOverlay'
import styles from './Camera.module.css'

function Camera({ openEditor }) {
  const { closeOverlay } = useOverlay()
  const { footage } = useFootage()
  const [mode, setMode] = useState('off')
  const [cameraType, setCameraType] = useState('video')
  const [isExpired, setIsExpired] = useState(false)
  const [light, setLight] = useState(false)
  const [mute, setMute] = useState(false)
  const [overlay, setOverlay] = useState(null)
  const [facingMode, setFacingMode] = useState(() => 
    storage.local.get(config.storage.facingMode) ?? 'environment'
  )
  const [preferences, setPreferences] = useState(() => 
    storage.local.get(config.storage.preferences) ?? {}
  )
  const streamRef = useRef(null)
  const videoRef = useRef(null)
  const isFirstRender = useRef(true)
  const startPromiseRef = useRef(null)
  let mounted = true
 
  const startCamera = async () => {
    try {
      // Wait for any previous acquisition to finish.
      if (startPromiseRef.current) {
        await startPromiseRef.current.catch(console.error)
      }
      if (!mounted) { 
        return // The component may have been cleaned up while waiting.
      }
      startPromiseRef.current = camera.on({ video: { facingMode: { exact: facingMode } }})
      const stream = await startPromiseRef.current
     // const stream = await camera.on({ video: { facingMode: { exact: facingMode } }})
      if (!mounted) { // avoids race condition with stopCamra on unmount
        // return camera.off(stream) // turned this off for debugging fullscreen in desktop, turn back on for production
      }
      streamRef.current = stream
      videoRef.current.srcObject = stream
    } catch (error) {
      console.error('Error accessing camera. Please try again.') // display error then close overlay or recover
      throw error
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      camera.off(streamRef.current) 
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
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

  // looks like these toggles and useEffects belong un the button

  const toggleLight = () => {
    setLight(prev => !prev)
  }

  const toggleMute = () => {
    setMute(prev => !prev)
  }

  useEffect(() => {
    if (streamRef.current) {
      light ? camera.dark(streamRef.current) : camera.light(streamRef.current)
    }
  }, [light])

  useEffect(() => {
    if (streamRef.current) {
      mute ? camera.mute(streamRef.current) : camera.unmute(streamRef.current)
    }
  }, [mute])

  const toggleOverlay = id => {
    setOverlay(prev => prev === id ? null : id)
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

  // this needs attention
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    stopCamera()
    startCamera()
  }, [facingMode])
  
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

  useEffect(() => {
  let active = true

  const startCamera = async () => {




      // Never retain a stream from an obsolete effect.
      if (!active) {
        camera.off(stream)
        return
      }

      streamRef.current = stream
      videoRef.current.srcObject = stream

    } catch (error) {
      if (active) {
        console.error('Error accessing camera:', error)
      }
    } finally {
      if (startPromiseRef.current === request) {
        startPromiseRef.current = null
      }
    }
  }

  stopCamera()
  startCamera()

  return () => {
    active = false
    stopCamera()
  }
}, [facingMode, stopCamera])
  
  return (
    <section className={styles.camera}>
      <TopNav 
        closeCamera={closeCamera} 
        mode={mode} 
        facingMode={facingMode}
        setIsExpired={setIsExpired} 
        toggleFacingMode={toggleFacingMode}
        toggleLight={toggleLight} 
        toggleOverlay={toggleOverlay} 
      />
      <ViewPort videoRef={videoRef} />
      <BottomNav
        facingMode={facingMode} 
        light={light} 
        mute={mute} 
        cameraType={cameraType} 
        mode={mode} 
        streamRef={streamRef} 
        isExpired={isExpired}
        overlay={overlay}
        toggleFacingMode={toggleFacingMode}
        toggleLight={toggleLight}
        toggleMute={toggleMute}
        setMode={setMode} 
        setCameraType={setCameraType} 
        toggleOverlay={toggleOverlay}
        openEditor={next}
      />
      {overlay === 'gridlines' && <GridlinesOverlay />}
      {overlay === 'settings' && <SettingsMenu capabilities={capabilities} setCapabilities={setCapabilities} />}
    </section>
  )
}

export default Camera
