import { useState, useEffect, Fragment } from 'react'
import { renderText } from '../../../utilities/renderText'
import useSidecar from '../../../hooks/useSidecar'
import styles from './LiveOverlays.module.css'

function LiveOverlays({ videoRef, draft }) {
  const { data } = useSidecar()
  const [currentItem, setCurrentItem] = useState({})

  const onTimeUpdate = event => {
    const { currentTime } = event.currentTarget
    const matchingCard = data.find(item => 
      currentTime >= Number(item.start) && currentTime <= Number(item.end))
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
    <Fragment>
      {draft.type === 'cards' &&
        <div className={styles.liveOverlays} style={draft.style}>
          <p>{renderText(draft)}</p>
        </div>
      }
      {currentItem.type === 'cards' &&
        <div className={styles.liveOverlays} style={currentItem.style}>
          <p>{renderText(currentItem)}</p>
        </div>
      }
      {draft.type === 'captions' && 
        <figcaption className={styles.liveCaptions} style={draft.style}>
          {renderText(draft)}
        </figcaption>
      }
      {currentItem.type === 'captions' && 
        <figcaption className={styles.liveCaptions} style={currentCaption.style}>
          {renderText(currentCaption)}
        </figcaption>
      }
    </Fragment>
  )
}

export default LiveCards
