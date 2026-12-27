import { useState, useRef, useEffect } from 'react'
import { DEFAULT_TEXT_STYLE } from './defaultTextStyle'
import { normalizeSegments } from '../../utilities/captionSegments'
import { textSchema, startSchema, endSchema } from './schema'
import { validator } from '../../utilities/validator'
import { validateData } from './validator'
import * as config from '../../config'
import storage from '../../utilities/storage'
import useSidecar from '../../hooks/useSidecar'
import TopNav from './TopNav/TopNav'
import BottomNav from './BottomNav/BottomNav'
import Video from './Video/Video'
import VideoOverlay from './VideoOverlay/VideoOverlay'
import VideoTimeline from './VideoTimeline/VideoTimeline'
import TimeRangeControl from './TimeRangeControl/TimeRangeControl'
import MusicMenu from './MusicMenu/MusicMenu'
import SpotBlurMenu from './SpotBlurMenu/SpotBlurMenu'
import CrankingMenu from './CrankingMenu/CrankingMenu'
import FiltersMenu from './FiltersMenu/FiltersMenu'
import SpliceMenu from './SpliceMenu/SpliceMenu'
import TextEditor from './TextEditor/TextEditor'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import styles from './Editor.module.css'

// videoRef.current.playbackRate = 0.5 // 50% speed slow motion

// cards menu should allow, take photo, take photo from current frame, seledt from current photos

// set start end as values js can math, the format on presentation with utility, (delete math util)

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

  const seek = microseconds => {
    const video = videoRef.current
    if (!video || !Number.isFinite(video.duration)) {
      return
    }
    const seconds = microseconds / 1_000_000
    const clampMin = Math.max(0, seconds)
    const clampMax = Math.min(clampMin, video.duration)
    video.currentTime = clampMax
  } 

  const pauseVideo = () => {
    setIsPaused(true)
  }

  const playVideo = () => {
    setIsPaused(false)
  }

  const restartVideo = () => {
    seek(0)
    playVideo()
  }

  const toggleMute = () => {
    setIsMuted(prev => !prev) 
  }

  const togglePause = () => {
    setIsPaused(prev => !prev) 
  }

  useEffect(() => {
    videoRef.current.muted = isMuted
  }, [isMuted])

  useEffect(() => {
    isPaused ? videoRef.current.play() : videoRef.current.pause()
  }, [isPaused])
  
  const commitDraft = () => {
    try {
      validateData(draft, data)
      const id = draft.id
      const type = draft.type
      // type might not be used
      const text = validator(draft.text.trim(), { ...textSchema, required: type === 'caption' })   // text should not be required for cards
      const start = validator(draft.start, startSchema)
      const end = validator(draft.end, endSchema)
      const style = draft.style
      const segments = normalizeSegments(text, draft.segments)

      // if remember checkbox is checked, set draft to storage
      // storage.local.set('text', draft)
      
      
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

  const initiateDraft = id => {
    if (!videoRef.current) {
      return
    }
    const { currentTime, duration } = videoRef.current
    console.log('raw currentTime: ', currentTime)
    console.log('raw duration: ', duration)
    
    const usDuration = duration * 1_000_000
    console.log('usDuration: ', usDuration)
    
    const usStartTime = currentTime * 1_000_000
    console.log('usStartTime: ', usStartTime)
    

    const newDuration = !Number.isInteger(usDuration) ? Math.round(usDuration) : usDuration
    const newStartTime = !Number.isInteger(usStartTime) ? Math.round(usStartTime) : usStartTime
    console.log('newDuration: ', newDuration)
    console.log('newStartTime: ', newStartTime)
    
    const startTime = newStartTime
    const endTime = Math.min(newStartTime + 3_000_000, newDuration) 
    console.log('endTime: ', endTime)

    
    /*
    const existingData = data.find(item => 
      startTime < item.end && endTime > item.start
    )
    if (existingData) {
      return existingData
    }
    */
    const { style: existingStyle } = storage.local.get('text') ?? {}
    const styleOverides = { 
      ...DEFAULT_TEXT_STYLE, 
      ...existingStyle
    }
    setDraft({
      id: crypto.randomUUID(),
      type: '', // might not need type
      text: '',
      start: startTime, 
      end: endTime,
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
      initiateDraft(id)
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
      // closeMenu()
    }
  }

  useEffect(() => { // will be using a submit button
    document.addEventListener('click', offClickToClose)
    return () => {
      document.removeEventListener('click', offClickToClose)
    }
  }, [offClickToClose])

  useEffect(() => {
    seek(draft.start)
  }, [draft.start])

  // move figure, this is a section
  
  return (
    <figure className={styles.editor}>
      {loading && <LoadingSpinner />}
      {!loading && activeMenu === null && 
        <TopNav openCamera={openCamera} isPaused={isPaused} togglePause={togglePause} isMuted={isMuted} toggleMute={toggleMute} /> 
      }
      <Video videoRef={videoRef} setLoading={setLoading} togglePause={togglePause} />
      <VideoTimeline videoRef={videoRef} />
      <VideoOverlay videoRef={videoRef} draft={draft} pauseVideo={pauseVideo} playVideo={playVideo} />
     
      {activeMenu !== null && 
        <div ref={menuRef} className={styles.menu}>
          <TimeRangeControl start={draft.start} end={draft.end} duration={videoRef.current?.duration * 1_000_000} setTimeRange={setTimeRange} />
          <TextEditor text={draft.text} style={draft.style} setDraft={setDraft} />
          <div>
            // fill: [palette]
            // stroke: [palette]
            // background: [palette]
          </div>
          <div>
            // line-height: [select]
            // animations: [select (presets)] 
            // position: x: [ ] y: [ ]
          </div>
          {/*
          {activeMenu === 'musicMenu' && <MusicMenu />}
          {activeMenu === 'spotBlurMenu' && <SpotBlurMenu />}
          {activeMenu === 'crankingMenu' && <CrankingMenu videoRef={videoRef} />}
          {activeMenu === 'filtersMenu' && <FiltersMenu />}
          {activeMenu === 'textMenu' && <TextEditor text={draft.text} style={draft.style} setDraft={setDraft} />}
          {activeMenu === 'spliceToolMenu' && <SpliceToolMenu videoRef={videoRef} />}
          
          */}
        </div>
      }
      <BottomNav openMenu={openMenu} openPublisher={openPublisher} />
    </figure>
  )
}

export default Editor
