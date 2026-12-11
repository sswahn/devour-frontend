import { useState, useEffect, useRef } from 'react'
import { renderText } from '../../../utilities/renderText'
import { subtract } from '../../../utilities/math'
import useSidecar from '../../../hooks/useSidecar'
import styles from './VideoOverlay.module.css'

function VideoOverlay({ videoRef, draft, pauseVideo, playVideo }) {
  const { data } = useSidecar()
  const [currentItem, setCurrentItem] = useState({})
  const prevCardRef = useRef(null)

  const onTimeUpdate = event => {
    const { currentTime } = event.currentTarget
    const matchingItem = data.find(item => 
      currentTime >= Number(item.start) && currentTime <= Number(item.end)
    )
    setCurrentItem(prev => {
      if (matchingItem?.id === prev?.id) {
        return prev
      }
      return matchingItem ?? {}
    })
  }

  useEffect(() => {
    if (currentItem.type !== 'card') {
      return
    }
    
    console.log('effect:', currentItem.id)
    
    const prevCard = prevCardRef.current
    prevCardRef.current = currentItem
    if (prevCard?.id === currentItem.id) {
      return
    }
    pauseVideo()
    const duration = subtract(currentItem.end, currentItem.start) * 1000
    const id = setTimeout(() => {
      console.log('timeout function fired!')
      setCurrentItem({})
      playVideo()
    }, duration)
    return () => {
      console.log('clearing timeout')
      console.log('cleanup:', {
        currentItem: currentItem.id,
        pauseVideo,
        playVideo
      })
      clearTimeout(id)
    }
  }, [ currentItem ])

  useEffect(() => {
    const video = videoRef?.current
    if (!video) {
      return
    }
    video.addEventListener('timeupdate', onTimeUpdate)
    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate)
    }
  }, [onTimeUpdate])

  return (
    <section className={styles.videoOverlay}>
      {draft.type === 'card' &&
        <div className={styles.card} style={draft.style}>
          <p>{renderText(draft)}</p>
        </div>
      }
      {currentItem.type === 'card' &&
        <div className={styles.card} style={currentItem.style}>
          <p>{renderText(currentItem)}</p>
        </div>
      }
      {draft.type === 'caption' && 
        <figcaption className={styles.caption} style={draft.style}>
          {renderText(draft)}
        </figcaption>
      }
      {currentItem.type === 'caption' && 
        <figcaption className={styles.caption} style={currentItem.style}>
          {renderText(currentItem)}
        </figcaption>
      }
    </section>
  )
}

export default VideoOverlay
