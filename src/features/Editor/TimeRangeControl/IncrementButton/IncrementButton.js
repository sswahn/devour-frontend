import { useRef, useEffect } from 'react'
import ChevronRightIcon from '../../../../components/Icons/ChevronRightIcon/ChevronRightIcon'
import styles from './IncrementButton.module.css'

function IncrementButton({ id, increment }) {
  const timer = useRef(null)
  const interval = useRef(null)

  const cleanup = () => {
    clearTimeout(timer.current)
    clearInterval(interval.current)
    timer.current = null
    interval.current = null
  }

  const onKeyDown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      increment(id)
    }
  }

  const onContextMenu = event => {
    event.preventDefault()
  }

  const onPointerDown = event => {
    increment(id)
    timer.current = setTimeout(() => {
      interval.current = setInterval(() => {
        increment(id)
      }, 100)
    }, 400)
  }

  const onPointerUp = event => {
    cleanup()
  }

  const onPointerCancel = event => {
    cleanup()
  }

  const onPointerLeave = event => {
    cleanup()
  }

  useEffect(() => {
    return () => {
      cleanup()
    }
  }, [])

  return (
    <button 
      className={styles.incrementButton} 
      onKeyDown={onKeyDown}
      onContextMenu={onContextMenu}
      onPointerDown={onPointerDown} 
      onPointerUp={onPointerUp} 
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerCancel} 
      aria-label="Increment">
      <ChevronRightIcon size={16} />
    </button>
  )
}

export default IncrementButton
