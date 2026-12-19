import { useState, useEffect } from 'react'
import styles from './CrankingMenu.module.css'

function CrankingMenu({ videoRef, draft }) {
  const [speed, setSpeed] = useState(1)
  
  const onChange = event => {
    // playbackRate: 0.5 is 50% speed (slow motion)
    // range should be 0 to 2, where 1 is normal speed,
    // 0 to 1 is slow motion or underCranking,
    // and 1 to 2 is fast motion or overCranking
    setSpeed(event.target.value)
  }

  const onTimeUpdate = event => {
    // find the currentSegment based on start/end values and crank:
    // Only update if the rate actually needs to change
    if (videoRef.current.playbackRate !== speed) {
      videoRef.current.playbackRate = speed
    }
  }

  // here we could make a new video (overlay similar to cardMenu) where we 
  // take a segment of video based on the start/end time.
  // or clamp the controls with videoRef.current.currentTime = start for rewind
  // and fast forward end at end time.
  // speed would have to be a propety on the draft object.
  // similar to music and blur, it should overlay other overlays such as captions and cards,
  // in fact only cards and captions which cannot overlay each other.
  // all other overlays can display at the same time.
  
  useEffect(() => {
    // need a timeupdate listener, to find the start/end point and begin cranking
  }, [])

  return (
    <section className={styles.crankingMenu}>
      {/* 
        needs slider to control speed: from 0 to 2, step should be .1. dont forget to create reusable slider 
        needs TimeRangeControl for start/end values
        needs at least a rewind and play button for testing cranking on timeline segment
      */}
    </section>
  )
}

export default CrankingMenu
