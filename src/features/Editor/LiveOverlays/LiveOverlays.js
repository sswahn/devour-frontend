import { useState, useEffect, Fragment } from 'react'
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
      {draft?.start &&
        <div className={styles.liveOverlays} style={draft.background?.style}>
          {draft.text && <p style={draft.text?.style}>{draft.text?.value}</p>}
          {draft.upload && <img src={draft.upload?.url} alt={draft.upload?.alt} style={draft.upload?.style} />}
        </div>
      }
      {currentItem?.start &&
        <div className={styles.liveOverlays} style={currentItem.background?.style}>
          {currentCard.text && <p style={currentItem.text?.style}>{currentItem.text?.value}</p>}
          {currentCard.upload && <img src={currentItem.upload?.url} alt={currentItem.upload?.alt} style={currentItem.upload?.style} />}
        </div>
      }
    </Fragment>
  )
}

export default LiveCards
