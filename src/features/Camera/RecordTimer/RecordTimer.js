import { useState, useRef, useEffect } from 'react'
import useFootage from '../../../hooks/useFootage'
import { subtract } from '../../../utilities/math'
import styles from './RecordTimer.module.css'

const MAX_DURATION = 60
/*
const formatTime = seconds => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `0${minutes}:${String(remainingSeconds).padStart(2, '0')}`
} */

const formatTime = seconds => {
  const totalCentiseconds = Math.max(0, Math.ceil(seconds * 100))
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
    const totalDuration = footage.reduce((total, clip) => total + clip.duration, 0)
    const timeRemaining = Math.max(0, Math.ceil(MAX_DURATION - totalDuration))
    setTimer(timeRemaining)
    setIsExpired(timeRemaining === 0)
  }, [footage])

  useEffect(() => {
    if (mode !== 'on') {
      return
    }
    // Capture the exact end time based on whatever `timer` is when started/resumed
    const endTime = performance.now() + timer * 1000
  
    interval.current = setInterval(() => {
      const remainingMs = endTime - performance.now()
      
      if (remainingMs <= 0) {
        setTimer(0)
        setIsExpired(true) // Trigger expiration right when it hits 0
        return clearInterval(interval.current)
      }
      
      setTimer(Number((remainingMs / 1000).toFixed(2)))
    }, 10)
  
    return () => {
      clearInterval(interval.current)
    }
  }, [mode]) // Keep dependencies strictly to [mode] so the effect doesn't restart every 10ms!

  /*
  useEffect(() => {
    if (mode === 'on' && timer === 0) {
      setIsExpired(true)
      clearInterval(interval.current)
    }
  }, [mode, timer, setIsExpired])

  useEffect(() => {
    if (mode !== 'on') {
      return
    }
    const interval = setInterval(() => {
     // setTimer(prev => Math.max(0, prev - 1))
      setTimer(prev => subtract(prev, 0.01))
    }, 10)

    return () => {
      clearInterval(interval)
    }
  }, [mode])
  */



  return (
    <div className={styles.recordTimer}>
      {formatTime(timer)}
    </div>
  )
}

export default RecordTimer
