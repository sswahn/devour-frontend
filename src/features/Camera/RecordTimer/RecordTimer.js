import { useState, useRef, useEffect } from 'react'
import * as config from '../../../config'
import storage from '../../../utilities/storage'
import styles from './RecordTimer.module.css'

const MAX_DURATION = 60 * 1000

// make a utility:
const formatTime = milliseconds => {
  const totalCentiseconds = Math.max(0, Math.ceil(milliseconds / 10))
  const mins = Math.floor(totalCentiseconds / 6000)
  const secs = Math.floor((totalCentiseconds % 6000) / 100)
  const centisecs = totalCentiseconds % 100
  const pad = n => String(n).padStart(2, '0')
  return `${pad(mins)}:${pad(secs)}.${pad(centisecs)}`
}

function RecordTimer({ mode, setIsExpired }) {
  const [timer, setTimer] = useState(() => 
    storage.local.get(config.local.timer) ?? MAX_DURATION
  )
  
  /*
  useEffect(() => {
    if (mode === 'on') {
      return
    }
    const totalDuration = footage.reduce((acc, val) => acc + val.duration, 0)
    const timeRemaining = Math.max(0, MAX_DURATION - totalDuration * 1000)
    setTimer(timeRemaining)
    setIsExpired(timeRemaining === 0)
  }, [footage])
  */

  
  useEffect(() => {
    if (mode !== 'on') {
      return
    }
    
    let frame
    const totalTime = performance.now() + timer // Capture the exact end time based on timer is when started/resumed
    const updateTimer = () => {
      const remainingTime = totalTime - performance.now()
      if (remainingTime < 0) {
        return setTimer(0)
      }
      setTimer(remainingTime)
      frame = requestAnimationFrame(updateTimer)
    }
    frame = requestAnimationFrame(updateTimer)
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [mode])

  useEffect(() => {
    if (timer === 0) {
      setIsExpired(true) 
    }
  }, [timer])
  
  return (
    <div className={styles.recordTimer}>
      {formatTime(timer)}
    </div>
  )
}

export default RecordTimer
