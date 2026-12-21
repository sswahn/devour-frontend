import { useState, useRef, useEffect } from 'react'
import useFootage from '../../../hooks/useFootage'
import styles from './RecordTimer.module.css'

const MAX_DURATION = 60

// make a utility:
const formatTime = seconds => {
  const totalCentiseconds = Math.max(0, Math.round(seconds * 100))
  const mins = Math.floor(totalCentiseconds / 6000)
  const secs = Math.floor((totalCentiseconds % 6000) / 100)
  const centisecs = totalCentiseconds % 100
  const pad = n => String(n).padStart(2, '0')
  return `${pad(mins)}:${pad(secs)}.${pad(centisecs)}`
}

function RecordTimer({ mode, setIsExpired }) {
  const { footage } = useFootage()
  const [timer, setTimer] = useState(MAX_DURATION)
  //const interval = useRef(null)
  const timerRef = useRef(timer)
  const animationFrameRef = useRef(null)

  useEffect(() => {
    if (mode === 'on') {
      return
    }
    const totalDuration = footage.reduce((total, clip) => total + clip.duration, 0)
    const timeRemaining = Math.max(0, Math.ceil(MAX_DURATION - totalDuration))
    setTimer(timeRemaining)
    setIsExpired(timeRemaining === 0)
  }, [footage])

  /*
  useEffect(() => {
    if (mode !== 'on') {
      return
    }
    
    // Capture the exact end time based on timer is when started/resumed
    const endTime = performance.now() + timer * 1000
  
    interval.current = setInterval(() => {
      const remainingMs = endTime - performance.now()

      // Trigger expiration right when it hits 0
      if (remainingMs <= 0) {
        setTimer(0)
        setIsExpired(true) 
        return clearInterval(interval.current)
      }
      
      setTimer(Number((remainingMs / 1000).toFixed(2)))
    }, 10)
  
    return () => {
      clearInterval(interval.current)
    }
  }, [mode])
  */



  // Run smooth, high-precision countdown synced to screen repaints
  useEffect(() => {
    if (mode !== 'on' || timerRef.current <= 0) {
      return
    }

    const endTime = performance.now() + timerRef.current * 1000

    const updateTimer = () => {
      const remainingMs = endTime - performance.now()

      if (remainingMs <= 0) {
        setTimer(0)
        setIsExpired(true)
        return
      }

      const nextTime = Number((remainingMs / 1000).toFixed(2))
      // Only trigger a React re-render when the displayed hundredth actually changes
      if (nextTime !== timerRef.current) {
        setTimer(nextTime)
      }

      animationFrameRef.current = requestAnimationFrame(updateTimer)
    }

    animationFrameRef.current = requestAnimationFrame(updateTimer)

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [mode, setIsExpired])
  
  return (
    <div className={styles.recordTimer}>
      {formatTime(timer)}
    </div>
  )
}

export default RecordTimer
