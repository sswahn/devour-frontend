import { useRef, useEffect } from 'react'
import ChevronRightIcon from '../../../../components/Icons/ChevronRightIcon/ChevronRightIcon'
import styles from './IncreaseButton.module.css'

function IncreaseButton({ id, increase }) {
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
      increase(id)
    }
  }

  const onPointerDown = event => {
    increase(id)
    timer.current = setTimeout(() => {
      interval.current = setInterval(() => {
        increase(id)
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
      className={styles.increaseButton} 
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown} 
      onPointerUp={onPointerUp} 
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerCancel} 
      aria-label="Increase">
      <ChevronRightIcon size={16} />
    </button>
  )
}

export default IncreaseButton
