import { useState, useEffect, Fragment } from 'react'
import { renderText } from '../../../utilities/renderText'
import { subtract } from '../../utilities/math'
import useSidecar from '../../../hooks/useSidecar'
import styles from './VideoOverlay.module.css'

function VideoOverlay({ videoRef, draft }) {
  const { data } = useSidecar()
  const [currentItem, setCurrentItem] = useState({})

  console.log('draft: ', draft)
  console.log('data: ', data)
  console.log('currentItem: ', currentItem)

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
    console.log('currentTime: ', videoRef.current.currentTime)
    pauseVideo()
    const id = setTimeout(() => {
      console.log('currentTime: ', videoRef.current.currentTime)
      playVideo()
    }, subtract(currentItem.end, currentItem.start))
    return () => {
      clearTimeout(id)
    }
  }, [currentItem])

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
