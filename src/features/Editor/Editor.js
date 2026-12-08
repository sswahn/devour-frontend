import { useState, useRef, useEffect } from 'react'
import { renderCaption } from '../../utilities/renderCaption'
import { DEFAULT_TEXT_STYLE } from '../../constants/defaultTextStyle'
import { errorHandler } from '../../utilities/errorHandler'
import { normalizeSegments } from '../../utilities/captionSegments'
import { storage } from '../../utilities/storage'
import { validateData } from './validator'
import * as config from '../../config'
import useSidecar from '../../hooks/useSidecar'
import TopNav from './TopNav/TopNav'
import SideNav from './SideNav/SideNav'
import VideoTimeline from './VideoTimeline/VideoTimeline'
import Video from './Video/Video'

// TODO: work on this next:
// these will consolidate to something like: LiveData
import LiveCaptions from './LiveCaptions/LiveCaptions'
import LiveCards from './LiveCards/LiveCards'

import MusicMenu from './MusicMenu/MusicMenu'
import SpliceToolMenu from './SpliceToolMenu/SpliceToolMenu'
import TextEditor from './TextEditor/TextEditor'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import styles from './Editor.module.css'

// videoRef.current.playbackRate = 0.5 // 50% speed slow motion

// if this gets too big, consider using providers for activeCaption/activeCards
function Editor({ openCamera, openPublisher }) {
  const { data, createSidecarData } = useSidecar()
  const [dataType, setDataType] = useState(undefined)
  const [activeData, setActiveData] = useState({})
  const [activeMenu, setActiveMenu] = useState(null)
  const [programmaticPause, setProgrammaticPause] = useState(null)
  const [loading, setLoading] = useState(false)
  const menuRef = useRef(null)
  const sideNavRef = useRef(null)
  const videoRef = useRef(null)
  
  const saveActiveData = () => {
    try {
      validateData(activeData, data)
      const id = activeData.id
      const type = activeData.type
      const text = validator.editor.captionText(activeData.text.trim())
      const start = validator.editor.start(activeData.start)
      const end = validator.editor.end(activeData.end)
      const style = activeData.style
      const segments = normalizeSegments(text, activeData.segments)
      createSidecarData({ id, type, text, start, end, style, segments })
      setActiveData({})
    } catch (error) {
      errorHandler(error, setErrors) // displayed where, needs dialog, or alert
    }
  }

  const createActiveData = id => {
    // need a 'reset to defaults' button
    const { style: existingStyle } = storage.local.get(config.storage.activeData) ?? {}
    const { currentTime, duration } = videoRef.current
    const existingData = data.find(item => 
      currentTime >= Number(item.start) && currentTime <= Number(item.end)
    )
    if (existingData) {
      return existingData
    }
    const newCurrentTime = Math.min(Math.round(currentTime * 100) / 100, duration)
    const newDuration = Math.floor(duration * 100) / 100
    const defaultEnd = add(newCurrentTime, 3)

    // check that end doesnt OVERLAP the start time of a possible following item:
    // search for next item after currentTime 
    // make sure its greater than currentTime + 3
    const hasOverlap = data.find(
      item => item.start > Number(newCurrentTime) && item.start < Number(defaultEnd)
    )
    const adjustedEnd = hasOverlap ? hasOverlap.start - 1 : Number(defaultEnd)
    
    return {
      id: crypto.randomUUID(),
      type: id.split('Menu')[0],
      text: '',
      start: newCurrentTime, 
      end: Math.min(adjustedEnd, newDuration),
      style: existingStyle ?? DEFAULT_TEXT_STYLE,
      segments: []
    }
  }
    
  const openMenu = id => {
    videoRef.current.pause()
    setProgrammaticPause(performance.now())
    setActiveMenu(id)
    if (id !== 'spliceToolMenu') {
      createActiveData(id)
    }
  }

  const closeMenu = () => {
    saveActiveData()
    setActiveMenu(null)
  }

  // make sure top nav buttons dont conflict
  const offClickToClose = event => {
    if (sideNavRef.current && sideNavRef.current.contains(event.target)) {
      return
    }
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      closeMenu()
    }
  }

  useEffect(() => {
    document.addEventListener('click', offClickToClose)
    return () => {
      document.removeEventListener('click', offClickToClose)
    }
  }, [offClickToClose])

  useEffect(() => {
    storage.local.set(config.storage.activeData, data)
  }, [data])

  return (
    <figure className={styles.editor}>
      <TopNav videoRef={videoRef} openCamera={openCamera} programmaticPause={programmaticPause} /> 
      <SideNav sideNavRef={sideNavRef} openMenu={openMenu} />
      <Video videoRef={videoRef} setLoading={setLoading} />
      <VideoTimeline videoRef={videoRef} />
      <LiveCaptions videoRef={videoRef} />
      {/* LiveCaptions & LiveCards will be consolidated into <LiveFeatures />
        <LiveCards videoRef={videoRef} activeCard={activeCard} />
      */}
      {activeMenu !== null && 
        <div className={styles.menu} ref={menuRef}>
          {activeMenu === 'musicMenu' && <MusicMenu />}
          {activeMenu === 'spliceToolMenu' && <SpliceToolMenu />}
          {activeMenu === 'captionMenu' && <TextEditor videoRef={videoRef} activeData={activeData} setActiveData={setActiveData} />}
          {activeMenu === 'cardMenu' && <TextEditor videoRef={videoRef} activeData={activeData} setActiveData={setActiveData} />}
        </div>
      }
      {activeData?.text && 
        <figcaption className={styles.liveCaptions} style={activeData.style}>
          {renderCaption(activeData)}
        </figcaption>
      }
      {loading && <LoadingSpinner />}
    </figure>
  )
}

export default Editor
