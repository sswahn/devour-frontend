import { useRef } from 'react'
import ChevronLeftIcon from '../../../../components/Icons/ChevronLeftIcon/ChevronLeftIcon'
import styles from './DecreaseButton.module.css'

function DecreaseButton({ id, decrease }) {
  const timer = useRef(null)

  const cleanup = () => {
    if (timer.current) { 
      clearTimeout(timer.current)
      timer.current = null
    }
  }

  const onClick = event => {
    decrease(id)
  }

  const onPointerDown = event => {
    timer.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        decrease(id)
      }, 100)
    }, 400)
  }

  const onPointerUp = () => {
    cleanup()
  }

  const onPointerCancel = event => {
    cleanup()
  }
  
  return (
    <button className={styles.decreaseButton} onClick={onClick} onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel} aria-label="Decrease">
      <ChevronLeftIcon size={16} />
    </button>
  )
}

export default DecreaseButton
