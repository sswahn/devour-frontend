import { useState, useRef, useEffect } from 'react'
import { DEFAULT_TEXT_STYLE } from '../../constants/defaultTextStyle'
import { normalizeSegments } from '../../utilities/captionSegments'
import { textSchema, startSchema, endSchema } from './schema'
import { validator } from '../../utilities/validator'
import { validateData } from './validator'
import { add } from '../../utilities/math'
import * as config from '../../config'
import storage from '../../utilities/storage'
import useSidecar from '../../hooks/useSidecar'
import TopNav from './TopNav/TopNav'
import SideNav from './SideNav/SideNav'
import Video from './Video/Video'
import VideoOverlay from './VideoOverlay/VideoOverlay'
import VideoTimeline from './VideoTimeline/VideoTimeline'
import MusicMenu from './MusicMenu/MusicMenu'
import SpliceToolMenu from './SpliceToolMenu/SpliceToolMenu'
import TextEditor from './TextEditor/TextEditor'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import styles from './Editor.module.css'

// videoRef.current.playbackRate = 0.5 // 50% speed slow motion

function Editor({ openCamera, openPublisher }) {
  const { data, createSidecarData } = useSidecar()
  const [draft, setDraft] = useState({
    id: '',
    type: '',
    text: '',
    start: 0, 
    end: 0,
    style: {},
    segments: []
  })
  const [activeMenu, setActiveMenu] = useState(null)
  const [isPaused, setIsPaused] = useState(false)
  const [loading, setLoading] = useState(false)
  const menuRef = useRef(null)
  const sideNavRef = useRef(null)
  const videoRef = useRef(null)

  const playVideo = () => {
    if (isPaused) {
      videoRef.current.play()
      setIsPaused(false)
    }
  }

  const pauseVideo = () => {
    if (!isPaused) {
      videoRef.current.pause()
      setIsPaused(true)
    }
  }

  const togglePause = () => {
    isPaused ? videoRef.current.play() : videoRef.current.pause()
    setIsPaused(prev => !prev) 
  }
  
  const commitDraft = () => {
    try {
      validateData(draft, data)
      const id = draft.id
      const type = draft.type
      const text = validator(draft.text.trim(), textSchema)
      const start = validator(draft.start, startSchema)
      const end = validator(draft.end, endSchema)
      const style = draft.style
      const segments = normalizeSegments(text, draft.segments)
      createSidecarData({ id, type, text, start, end, style, segments })
      setDraft({
        id: '',
        type: '',
        text: '',
        start: 0, 
        end: 0,
        style: { ...style }, 
        segments: []
      })
    } catch (error) {
      console.error('Editor: ', error)
    }
  }

  const createDraft = id => {
    const { currentTime, duration } = videoRef.current
    const existingData = data.find(item => 
      currentTime >= Number(item.start) && currentTime <= Number(item.end)
    )
    if (existingData) {
      console.log('returning existingData to edit: ', existingData)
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
    // need a 'reset to defaults' button
    const { style: existingStyle } = storage.local.get(config.storage.draft) ?? {}
    // existingStyle will be different depending on the type, 
    // if prevType was a caption, and current is a card, wouldnt use existingStyle
    // so, type === draft.type then existingStyle, else default?
    // maybe store styles specifically, by type
    // const { style: prevStyle } = storage.local.get(type) ?? {}

    const type = id.split('Menu')[0]
    const defaultBackground = type === 'card' ? 'black': 'transparent'
    setDraft({
      id: crypto.randomUUID(),
      type: type,
      text: '',
      start: newCurrentTime, 
      end: Math.min(adjustedEnd, newDuration),
      style: { ...DEFAULT_TEXT_STYLE, backgroundColor: defaultBackground  }, // eventual prevStyle 
      segments: []
    })
  }
    
  const openMenu = id => {
    pauseVideo()
    if (id !== 'spliceToolMenu') {
      createDraft(id)
    }
    setActiveMenu(id)
  }

  const closeMenu = () => {
    commitDraft()
    setActiveMenu(null)
    playVideo()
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
    storage.local.set(config.storage.draft, draft)
  }, [draft])

  return (
    <figure className={styles.editor}>
      <Video videoRef={videoRef} setLoading={setLoading} togglePause={togglePause} />
      <VideoTimeline videoRef={videoRef} />
      <VideoOverlay videoRef={videoRef} draft={draft} />
      {activeMenu !== null && 
        <div className={styles.menu} ref={menuRef}>
          {activeMenu === 'musicMenu' && <MusicMenu />}
          {activeMenu === 'spliceToolMenu' && <SpliceToolMenu videoRef={videoRef} />}
          {activeMenu === 'captionMenu' && <TextEditor videoRef={videoRef} draft={draft} setDraft={setDraft} />}
          {activeMenu === 'cardMenu' && <TextEditor videoRef={videoRef} draft={draft} setDraft={setDraft} />}
        </div>
      }
      {loading ? <LoadingSpinner /> : <>
        <TopNav videoRef={videoRef} openCamera={openCamera} isPaused={isPaused} togglePause={togglePause} /> 
        <SideNav sideNavRef={sideNavRef} openMenu={openMenu} openPublisher={openPublisher} />
      </>}
    </figure>
  )
}

export default Editor
