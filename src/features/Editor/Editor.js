import { useState, useRef, useEffect } from 'react'
import TopNav from './TopNav/TopNav'
import SideNav from './SideNav/SideNav'
import VideoTimeline from './VideoTimeline/VideoTimeline'
import Video from './Video/Video'
import LiveCaptions from './LiveCaptions/LiveCaptions'
import LiveCards from './LiveCards/LiveCards'
import MusicMenu from './MusicMenu/MusicMenu'
import SpliceToolMenu from './SpliceToolMenu/SpliceToolMenu'
import CaptionsMenu from './CaptionsMenu/CaptionsMenu'
import CardsMenu from './CardsMenu/CardsMenu'
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner'
import styles from './Editor.module.css'

// videoRef.current.playbackRate = 0.5 // 50% speed slow motion

function Editor({ openCamera, openPublisher }) {
  const [activeMenu, setActiveMenu] = useState(null)
  const [programmaticPause, setProgrammaticPause] = useState(null)
  const [loading, setLoading] = useState(false)
  const editorRef = useRef(null)
  const videoRef = useRef(null)

  const openMenu = id => {
    videoRef.current.pause()
    setProgrammaticPause(performance.now())
    setActiveDropdown(prev => prev === id ? null : id)
  }

  const offClickToClose = event => {
    if (editorRef.current && !editorRef.current.contains(event.target)) {
      closeMusicMenu()
    }
  }

  useEffect(() => {
    document.addEventListener('click', offClickToClose)
    return () => {
      document.removeEventListener('click', offClickToClose)
    }
  }, [offClickToClose])

  return (
    <figure ref={editorRef} className={styles.editor}>
      <TopNav videoRef={videoRef} openCamera={openCamera} programmaticPause={programmaticPause} /> 
      <SideNav openMenu={openMenu} />
      <Video videoRef={videoRef} setLoading={setLoading} />
      <VideoTimeline videoRef={videoRef} />
      <LiveCaptions videoRef={videoRef} />
      {/*
        <LiveCards videoRef={videoRef} activeCard={activeCard} />
      */}
      {activeMenu === 'musicMenu' && <MusicMenu />}
      {activeMenu === 'spliceToolMenu' && <SpliceToolMenu />}
      {/* need to combine captions menu and cards menu into reusable <TextMenu /> or something */}
      {activeMenu === 'captionsMenu' && <CaptionsMenu videoRef={videoRef} />}
      {activeMenu === 'cardsMenu' && <CardsMenu videoRef={videoRef} />}
      {loading && <LoadingSpinner />}
    </figure>
  )
}

export default Editor
