import { useState, useEffect, Fragment } from 'react'
import { renderText } from '../../../utilities/renderText'
import useSidecar from '../../../hooks/useSidecar'
import styles from './VideoOverlay.module.css'

function VideoOverlay({ videoRef, draft }) {
  const { data } = useSidecar()
  const [currentItem, setCurrentItem] = useState({})

  console.log('draft in videoOverlay: ', draft)


  const onTimeUpdate = event => {
    const { currentTime } = event.currentTarget
    const matchingCard = data.find(item => 
      currentTime >= Number(item.start) && currentTime <= Number(item.end)
    )
    setCurrentItem(prev => {
      if (matchingCard?.id === prev?.id) {
        return prev
      }
      return matchingCard ?? {}
    })
  }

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
      {/*draft.type === 'cards' &&
        <div className={styles.card} style={draft.style}>
          <p>{renderText(draft)}</p>
        </div>
      }
      {currentItem.type === 'cards' &&
        <div className={styles.card} style={currentItem.style}>
          <p>{renderText(currentItem)}</p>
        </div>
      */}
      {draft.type === 'captions' && 
        <figcaption className={styles.caption} style={draft.style}>
          {renderText(draft)}
        </figcaption>
      }
      {currentItem.type === 'captions' && 
        <figcaption className={styles.caption} style={currentItem.style}>
          {renderText(currentItem)}
        </figcaption>
      }
    </section>
  )
}

export default VideoOverlay
