import { useState, useRef } from 'react'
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
  // musicMenu, spliceToolMenu, captionsMenu, cardsMenu
  
  const [programmaticPause, setProgrammaticPause] = useState(null)
  const [loading, setLoading] = useState(false)
  const editorRef = useRef(null)
  const videoRef = useRef(null)


  const openCaptionsMenu = () => {
    videoRef.current.pause()
    setProgrammaticPause(performance.now())
    setCaptionsMenuIsOpen(true)
  }
  
  const openCardsMenu = () => {
    videoRef.current.pause()
    setProgrammaticPause(performance.now())
    setCardsMenuIsOpen(true)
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
      <SideNav 
        openMusicMenu={openMusicMenu}
        openSpliceToolMenu={openSpliceToolMenu} 
        openCardsMenu={openCardsMenu} 
        openCaptionsMenu={openCaptionsMenu} 
        openPublisher={openPublisher} 
      />
      <Video videoRef={videoRef} setLoading={setLoading} />
      <VideoTimeline videoRef={videoRef} />
      <LiveCaptions videoRef={videoRef} />
      {/*
        <LiveCards videoRef={videoRef} activeCard={activeCard} />
      */}
      {activeMenu === 'musicMenuIsOpen' && <MusicMenu />}
      {activeMenu === 'spliceToolMenu' && <SpliceToolMenu />}
      {activeMenu === 'captionsMenu' && <CaptionsMenu videoRef={videoRef} />}
      {activeMenu === 'cardsMenu' && <CardsMenu videoRef={videoRef} />}
      {loading && <LoadingSpinner />}
    </figure>
  )
}

export default Editor
