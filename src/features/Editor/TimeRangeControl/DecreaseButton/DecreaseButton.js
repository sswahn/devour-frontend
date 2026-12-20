import { useRef } from 'react'
import ChevronLeftIcon from '../../../../components/Icons/ChevronLeftIcon/ChevronLeftIcon'
import styles from './DecreaseButton.module.css'

function DecreaseButton({ id, decrease }) {
  const timer = useRef(null)

  const onClick = event => {
    decrease(id)
  }

  const onPressDown = event => {
    timer.current = setTimeout(() => {
      intervalRef.current = setInterval(() => decrease(id), 100)
    }, 400)
  }

  const onPressUp = () => {
    if (timer.current) { 
      clearTimeout(timer.current)
      timer.current = null
    }
  }
  
  return (
    <button className={styles.decreaseButton} onClick={onClick} onPressDown={onPressDown} onPressUp={onPressUp} aria-label="Decrease">
      <ChevronLeftIcon size={16} />
    </button>
  )
}

export default DecreaseButton
