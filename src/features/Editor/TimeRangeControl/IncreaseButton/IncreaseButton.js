import ChevronRightIcon from '../../../../components/Icons/ChevronRightIcon/ChevronRightIcon'
import styles from './IncreaseButton.module.css'

function IncreaseButton({ increase }) {

  const onClick = event => {
    increase()
  }
  
  return (
    <button className={styles.increaseButton} onClick={onClick} aria-label="Increase">
      <ChevronRightIcon />
    </button>
  )
}

export default IncreaseButton
