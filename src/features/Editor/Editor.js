import { useState, useRef, useEffect } from 'react'
import { DEFAULT_TEXT_STYLE } from '../../constants/defaultTextStyle'
import { normalizeSegments } from '../../utilities/captionSegments'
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
  const [programmaticPause, setProgrammaticPause] = useState(null)
  const [loading, setLoading] = useState(false)
  const menuRef = useRef(null)
  const sideNavRef = useRef(null)
  const videoRef = useRef(null)
  
  const commitDraft = () => {
    try {
      validateData(activeData, data)
      const id = draft.id
      const type = draft.type
      const text = validator.editor.captionText(draft.text.trim())
      const start = validator.editor.start(draft.start)
      const end = validator.editor.end(draft.end)
      const style = draft.style
      const segments = normalizeSegments(text, draft.segments)
      createSidecarData({ id, type, text, start, end, style, segments })
      setDraft({})
    } catch (error) {
      alert(error)
    }
  }

  const createDraft = id => {
    console.log('creating draft.')
    const { currentTime, duration } = videoRef.current
    const existingData = data.find(item => 
      currentTime >= Number(item.start) && currentTime <= Number(item.end)
    )
    console.log('looking for existing data')
    if (existingData) {
      console.log('returning existingData to edit: ', existingData)
      return existingData
    }
    console.log('doing math.')
    const newCurrentTime = Math.min(Math.round(currentTime * 100) / 100, duration)
    const newDuration = Math.floor(duration * 100) / 100
    const defaultEnd = add(newCurrentTime, 3)

    // check that end doesnt OVERLAP the start time of a possible following item:
    // search for next item after currentTime 
    // make sure its greater than currentTime + 3
    console.log('finding overlap.')
    const hasOverlap = data.find(
      item => item.start > Number(newCurrentTime) && item.start < Number(defaultEnd)
    )
    console.log('adjusting end.')
    const adjustedEnd = hasOverlap ? hasOverlap.start - 1 : Number(defaultEnd)
    // need a 'reset to defaults' button
    const { style: existingStyle } = storage.local.get(config.storage.draft) ?? {}
    console.log('returning formatted draft object.')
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
    console.log('opening menu')
    if (id !== 'spliceToolMenu') {
      createDraft(id)
    }
  }

  const closeMenu = () => {
    commitDraft()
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
    storage.local.set(config.storage.draft, draft)
  }, [draft])

  return (
    <figure className={styles.editor}>
      <TopNav videoRef={videoRef} openCamera={openCamera} programmaticPause={programmaticPause} /> 
      <SideNav sideNavRef={sideNavRef} openMenu={openMenu} />
      <Video videoRef={videoRef} setLoading={setLoading} />
      <VideoTimeline videoRef={videoRef} />
      <VideoOverlay videoRef={videoRef} draft={draft} />
      {activeMenu !== null && 
        <div className={styles.menu} ref={menuRef}>
          {activeMenu === 'musicMenu' && <MusicMenu />}
          {activeMenu === 'spliceToolMenu' && <SpliceToolMenu />}
          {activeMenu === 'captionMenu' && <TextEditor videoRef={videoRef} draft={draft} setDraft={setDraft} />}
          {activeMenu === 'cardMenu' && <TextEditor videoRef={videoRef} draft={draft} setDraft={setDraft} />}
        </div>
      }
      {loading && <LoadingSpinner />}
    </figure>
  )
}

export default Editor
