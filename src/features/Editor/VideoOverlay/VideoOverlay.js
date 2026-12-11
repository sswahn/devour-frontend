import { useState, useEffect, useRef } from 'react'
import { renderText } from '../../../utilities/renderText'
import { subtract } from '../../../utilities/math'
import useSidecar from '../../../hooks/useSidecar'
import styles from './VideoOverlay.module.css'

function VideoOverlay({ videoRef, draft, pauseVideo, playVideo }) {
  const { data } = useSidecar()
  const [currentItem, setCurrentItem] = useState({})
  const activeCardRef = useRef(null)
  const timeoutRef = useRef(null)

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

    if (matchingItem?.type !== 'card') {
      return
    }
  
    if (activeCardRef.current === matchingItem.id) {
      return
    }
  
    activeCardRef.current = matchingItem.id
  
    clearTimeout(timeoutRef.current)
  
    pauseVideo()
  
    const duration = Number(
      subtract(matchingItem.end, currentTime)
    ) * 1000
  
    timeoutRef.current = setTimeout(() => {
      activeCardRef.current = null
      timeoutRef.current = null
      playVideo()
    }, duration)
  }

  /*
  useEffect(() => {
    if (currentItem.type !== 'card') {
      return
    }
    const prevCard = prevCardRef.current
    prevCardRef.current = currentItem
    if (prevCard?.id === currentItem.id) {
      return
    }
    console.log('pause currentTime: ', videoRef.current.currentTime)
    pauseVideo()
    const duration = subtract(currentItem.end, currentItem.start) * 1000
    console.log('duration: ', duration)
    const id = setTimeout(() => {
      console.log('play currentTime: ', videoRef.current.currentTime)
      playVideo()
    }, duration)
    return () => {
      console.log('clearing timeout')
      clearTimeout(id)
    }
  }, [ currentItem, pauseVideo, playVideo ])
  */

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
