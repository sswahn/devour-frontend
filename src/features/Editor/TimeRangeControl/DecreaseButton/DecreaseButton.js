import { useRef, useEffect } from 'react'
import ChevronLeftIcon from '../../../../components/Icons/ChevronLeftIcon/ChevronLeftIcon'
import styles from './DecreaseButton.module.css'

function DecreaseButton({ id, decrease }) {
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
      decrease(id)
    }
  }

  const onPointerDown = event => {
    decrease(id)
    timer.current = setTimeout(() => {
      interval.current = setInterval(() => {
        decrease(id)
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
      className={styles.decreaseButton} 
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown} 
      onPointerUp={onPointerUp} 
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerCancel} 
      aria-label="Decrease">
      <ChevronLeftIcon size={16} />
    </button>
  )
}

export default DecreaseButton
