import { useRef, useEffect } from 'react'
import ChevronLeftIcon from '../../../../components/Icons/ChevronLeftIcon/ChevronLeftIcon'
import styles from './DecrementButton.module.css'

function DecrementButton({ id, decrement }) {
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
      decrement(id)
    }
  }

  const onContextMenu = event => {
    event.preventDefault()
  }

  const onPointerDown = event => {
    decrement(id)
    timer.current = setTimeout(() => {
      interval.current = setInterval(() => {
        decrement(id)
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
      className={styles.decrementButton} 
      onKeyDown={onKeyDown}
      onContextMenu={onContextMenu}
      onPointerDown={onPointerDown} 
      onPointerUp={onPointerUp} 
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerCancel} 
      aria-label="Decrement">
      <ChevronLeftIcon size={14} />
    </button>
  )
}

export default DecrementButton
