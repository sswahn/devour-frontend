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
import BottomNav from './BottomNav/BottomNav'
import Video from './Video/Video'
import VideoOverlay from './VideoOverlay/VideoOverlay'
import VideoTimeline from './VideoTimeline/VideoTimeline'
import TimeRangeControl from './TimeRangeControl/TimeRangeControl'
import MusicMenu from './MusicMenu/MusicMenu'
import SpotBlurMenu from './SpotBlurMenu/SpotBlurMenu'
import CrankingMenu from './CrankingMenu/CrankingMenu'
import FiltersMenu from './FiltersMenu/FiltersMenu'
import SpliceToolMenu from './SpliceToolMenu/SpliceToolMenu'
import TextEditor from './TextEditor/TextEditor'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import styles from './Editor.module.css'

// videoRef.current.playbackRate = 0.5 // 50% speed slow motion

// cards menu should allow, take photo, take photo from current frame, seledt from current photos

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
  const [isMuted, setIsMuted] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [loading, setLoading] = useState(false)
  const menuRef = useRef(null)
  const sideNavRef = useRef(null)
  const videoRef = useRef(null)

  const toggleMute = () => {
    setIsMuted(prev => {
      const mute = !prev
      videoRef.current.muted = mute
      return mute
    }) 
  }

  const pauseVideo = () => {
    videoRef.current.pause()
    setIsPaused(true)
  }

  const playVideo = () => {
    videoRef.current.play()
    setIsPaused(false)
  }

  const restartVideo = () => {
    videoRef.current.currentTime = 0
    playVideo()
  }

  const togglePause = () => {
    setIsPaused(prev => {
      const paused = !prev
      paused ? videoRef.current.play() : videoRef.current.pause()
      return paused
    }) 
  }
  
  const commitDraft = () => {
    try {
      validateData(draft, data)
      const id = draft.id
      const type = draft.type
      const text = validator(draft.text.trim(), { ...textSchema, required: type === 'caption' })   // text should not be required for cards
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
    if (!videoRef.current) {
      return
    }
    const { currentTime, duration } = videoRef.current
    const existingData = data.find(item => 
      currentTime >= Number(item.start) && currentTime <= Number(item.end)
    )
    if (existingData) {
      console.log('Edit existingData: ', existingData)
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
    // need a 'reset to defaults' button for styles in textEditor
    // consider consolidating textAlign and positioning sliders
    // then replace cartesian plane with reset button
    const type = id.split('Menu')[0]
    const { style: existingStyle } = storage.local.get(type) ?? {}
    const styleOverides = { 
      ...DEFAULT_TEXT_STYLE, 
      backgroundColor: type === 'card' ? 'black': 'transparent', 
    //  ...existingStyle
    }
    setDraft({
      id: crypto.randomUUID(),
      type: type,
      text: '',
      start: newCurrentTime, 
      end: Math.min(adjustedEnd, newDuration),
      style: styleOverides,
      segments: []
    })
  }

  const setTimeRange = ({ target: { id, value } }) => {
    setDraft(prev => ({ ...prev, [id]: Math.round(value * 100) / 100 })) // start/end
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
    restartVideo()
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

  useEffect(() => { // will be using a submit button
    document.addEventListener('click', offClickToClose)
    return () => {
      document.removeEventListener('click', offClickToClose)
    }
  }, [offClickToClose])

  useEffect(() => {
    storage.local.set(draft.type, draft)
  }, [draft])

  // move figure, this is a section
  return (
    <>
    <figure className={styles.editor}>
      <Video videoRef={videoRef} setLoading={setLoading} togglePause={togglePause} />
      <VideoTimeline videoRef={videoRef} />
      <VideoOverlay videoRef={videoRef} draft={draft} pauseVideo={pauseVideo} playVideo={playVideo} />

      {/*
        TimeRangeControl is required for all overlays except spliceTool.
        To make a consistent UI, consider keeping it visiable in all menus 
        (as opposed to hiding it in a dropdown, like in Text Editor / Text Toolbar).
      */}

      {activeMenu !== null && 
        <div className={styles.menu} ref={menuRef}>
          <TimeRangeControl start={draft.start} end={draft.end} setTimeRange={setTimeRange} duration={videoRef.current?.duration} />
          {/*activeMenu === 'musicMenu' && <MusicMenu />}
          {activeMenu === 'spotBlurMenu' && <SpotBlurMenu />}
          {activeMenu === 'crankingMenu' && <CrankingMenu videoRef={videoRef} />}
          {activeMenu === 'filtersMenu' && <FiltersMenu />}
          {activeMenu === 'spliceToolMenu' && <SpliceToolMenu videoRef={videoRef} />}
          {activeMenu === 'captionMenu' && <TextEditor text={draft.text} style={draft.style} setDraft={setDraft} />}
          {activeMenu === 'cardMenu' && <TextEditor text={draft.text} style={draft.style} setDraft={setDraft} /> */}
        </div>
      }
      {loading ? <LoadingSpinner /> : <>
        <TopNav openCamera={openCamera} isPaused={isPaused} togglePause={togglePause} isMuted={isMuted} toggleMute={toggleMute} /> 
        <SideNav sideNavRef={sideNavRef} openMenu={openMenu} openPublisher={openPublisher} />
      </>}
      <BottomNav openMenu={openMenu} openPublisher={openPublisher} />
    </figure>
    </>
  )
}

export default Editor
