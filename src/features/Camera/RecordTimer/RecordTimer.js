import { useState, useRef, useEffect } from 'react'
import useFootage from '../../../hooks/useFootage'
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
  const { footage } = useFootage()
  const [timer, setTimer] = useState(MAX_DURATION)
  const interval = useRef(null)

  useEffect(() => {
    if (mode === 'on') {
      return
    }
    const totalDuration = footage.reduce((acc, val) => acc + val.duration, 0)
    const timeRemaining = Math.max(0, MAX_DURATION - totalDuration * 1000)
    setTimer(timeRemaining)
    setIsExpired(timeRemaining === 0)
  }, [footage])

  
  useEffect(() => {
    if (mode !== 'on') {
      return
    }
    // Capture the exact end time based on timer is when started/resumed
    const endTime = performance.now() + timer

    /*
    interval.current = setInterval(() => {
      const remainingMs = endTime - performance.now()

      // Trigger expiration right when it hits 0
      if (remainingMs <= 0) {
        setTimer(0)
        return clearInterval(interval.current)
      }
      setTimer(remainingMs / 1000)
    }, 10)
    */
    
    let frame
    const updateTimer = () => {
      const remainingMs = endTime - performance.now()
      if (remainingMs < 0) {
        return setTimer(0)
      }
      setTimer(remainingMs)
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
