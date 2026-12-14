import { useState } from 'react'
import styles from './CrankingMenu.module.css'

function CrankingMenu({ videoRef, draft }) {
  
  const onChange = event => {
    // playbackRate: 0.5 is 50% speed (slow motion)
    // range should be 0 to 2, where 1 is normal speed,
    // 0 to 1 is slow motion or underCranking,
    // and 1 to 2 is fast motion or overCranking
    // this should be set this way during playback:
    videoRef.current.playbackRate = event.target.value

  }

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
