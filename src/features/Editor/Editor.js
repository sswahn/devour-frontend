import { useState, useRef, useEffect } from 'react'
import { renderCaption } from '../../utilities/renderCaption'
import { DEFAULT_TEXT_STYLE } from '../../constants/defaultTextStyle'
import { errorHandler } from '../../utilities/errorHandler'
import { normalizeSegments } from '../../utilities/captionSegments'
import { storage } from '../../utilities/storage'
import * as config from '../../config'
import useSidecar from '../../hooks/useSidecar'
import TopNav from './TopNav/TopNav'
import SideNav from './SideNav/SideNav'
import VideoTimeline from './VideoTimeline/VideoTimeline'
import Video from './Video/Video'
import LiveCaptions from './LiveCaptions/LiveCaptions'
import LiveCards from './LiveCards/LiveCards'
import MusicMenu from './MusicMenu/MusicMenu'
import SpliceToolMenu from './SpliceToolMenu/SpliceToolMenu'
import TextEditor from './TextEditor/TextEditor'
import CardsMenu from './CardsMenu/CardsMenu'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import styles from './Editor.module.css'

// videoRef.current.playbackRate = 0.5 // 50% speed slow motion

// if this gets too big, consider using providers for activeCaption/activeCards
function Editor({ openCamera, openPublisher }) {
  const { createSidecarData } = useSidecar()
  const [dataType, setDataType] = useState(undefined)
  const [activeData, setActiveData] = useState(() => {
    // return localstorage if not null
    const video = videoRef.current
    if (!video || !Number.isFinite(video.duration)) {
      return {}
    }
    // check that end doesnt overlap the start time of a possible following item
    // search for next item after currentTime make sure its greater than currentTime + 3

    // this should be set when the menu opens not here
    const currentTime = Math.min(Math.round(video.currentTime * 100) / 100, video.duration)
    const duration = Math.floor(video.duration * 100) / 100
    return {
      id: crypto.randomUUID(),
      type: undefined,
      text: '',
      start: currentTime, 
      end: Math.min(add(currentTime, 3), duration),
      style: DEFAULT_TEXT_STYLE,
      segments: []
    }
  })
  const [activeMenu, setActiveMenu] = useState(null)
  const [programmaticPause, setProgrammaticPause] = useState(null)
  const [loading, setLoading] = useState(false)
  const menuRef = useRef(null)
  const sideNavRef = useRef(null)
  const videoRef = useRef(null)

  
  const saveActiveData = () => {
    try {
      // validateData(data) // has no overlap validation
      const id = activeData.id
      const type = 
      const text = validator.editor.captionText(activeData.text.trim())
      const start = validator.editor.start(activeData.start)
      const end = validator.editor.end(activeData.end)
      const style = activeData.style
      const segments = normalizeSegments(text, activeData.segments)

      // copy captions provider functionality into "editor provider"
      // then delete both captions and cards providers
      // change them in Wizard
      // from provider/hook use: 
      
      createSidecarData({ id, text, start, end, style, segments })
      // might need a type param:
      // const type = 'captions'
      // createSidecarData(type, {...})
      setActiveData({})
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }

  const createActiveData = id => {
    let type 
    if (id === 'captionsMenu' || id === 'cardsMenu') {
      type = id === 'captionsMenu' ? 'caption' : 'card'
    }
    
    // check that end doesnt overlap the start time of a possible following item
    // search for next item after currentTime make sure its greater than currentTime + 3
    const { currentTime, duration } = videoRef.current
    // this should be set when the menu opens not here
    const newCurrentTime = Math.min(Math.round(currentTime * 100) / 100, duration)
    const newDuration = Math.floor(duration * 100) / 100
    return {
      id: crypto.randomUUID(),
      type: type,
      text: '',
      start: newCurrentTime, 
      end: Math.min(add(newCurrentTime, 3), newDuration),
      style: DEFAULT_TEXT_STYLE,
      segments: []
    }
  }
    
  const openMenu = id => {
    videoRef.current.pause()
    setProgrammaticPause(performance.now())
    createActiveData(id)
    setActiveMenu(id)
  }

  const closeMenu = () => {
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
    storage.local.set(config.storage.activeEdit, data)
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
          {activeMenu === 'captionsMenu' && <TextEditor videoRef={videoRef} activeData={activeData} setActiveData={setActiveData} />}
          {activeMenu === 'cardsMenu' && <TextEditor videoRef={videoRef} activeData={activeData} setActiveData={setActiveData} />}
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
