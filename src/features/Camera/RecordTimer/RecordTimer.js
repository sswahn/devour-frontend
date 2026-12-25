import { useState, useEffect } from 'react'
import * as config from '../../../config'
import storage from '../../../utilities/storage'
import { formatMilliseconds } from '../../../utilities/time'
import styles from './RecordTimer.module.css'

function RecordTimer({ mode, setIsExpired }) {
  const [timer, setTimer] = useState(() => 
    storage.local.get(config.storage.timer) ?? 60 * 1_000
  )
  
  useEffect(() => {
    if (mode !== 'on') {
      return
    }
    let frame
    const totalTime = performance.now() + timer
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

  useEffect(() => {
    if (mode === 'off') {
      storage.local.set(config.storage.timer, timer)
    }
  }, [mode])
  
  return (
    <div className={styles.recordTimer}>
      {formatMilliseconds(timer)}
    </div>
  )
}

export default RecordTimer
