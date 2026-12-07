import { useState, useEffect, Fragment } from 'react'
import { renderCaption } from '../../../utilities/renderCaption'
import useCaptions from '../../../hooks/useCaptions'
import styles from './LiveCaptions.module.css'

// this should be LiveOverlays or something and contain ALL the edits to the video (captions, cards, music, etc.)
function LiveCaptions({ videoRef }) {
  const { captions } = useCaptions()
  const [currentCaption, setCurrentCaption] = useState({})

  const onTimeUpdate = event => {
    const { currentTime } = event.currentTarget
    const matchingCaption = captions.find(caption => {
      return (currentTime >= Number(caption.start) && currentTime <= Number(caption.end))
    })
    setCurrentCaption(prev => {
      if (matchingCaption?.id === prev?.id) {
        return prev
      }
      return matchingCaption ?? {}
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

  return currentCaption?.text && (
    <figcaption className={styles.liveCaptions} style={currentCaption.style}>
      {renderCaption(currentCaption)}
    </figcaption>
  )
}

export default LiveCaptions
