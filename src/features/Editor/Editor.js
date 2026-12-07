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
  const menuRef = useRef(null)
  const sideNavRef = useRef(null)
  const videoRef = useRef(null)

  const openMenu = id => {
    videoRef.current.pause()
    setProgrammaticPause(performance.now())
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
          {activeMenu === 'captionsMenu' && <CaptionsMenu videoRef={videoRef} />}
          {/* need to combine captions menu and cards menu into reusable <TextMenu /> or something */}
          {/*activeMenu === 'cardsMenu' && <CardsMenu videoRef={videoRef} />*/}
        </div>
      }
      {activeCaption?.text && 
        <figcaption className={styles.liveCaptions} style={activeCaption.style}>
          {renderCaption(activeCaption)}
        </figcaption>
      }
      {loading && <LoadingSpinner />}
    </figure>
  )
}

export default Editor
