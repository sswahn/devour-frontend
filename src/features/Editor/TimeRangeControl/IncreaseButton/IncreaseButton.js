import ChevronRightIcon from '../../../components/Icons/ChevronRightIcon/ChevronRightIcon'
import styles from './IncreaseButton.module.css'

function IncreaseButton() {

  const onClick = event => {
    console.log('clicked increase button')
    // increase value by .01
  }
  
  return (
    <button className={styles.increaseButton} onClick={onClick} aria-label="Increase">
      <ChevronRightIcon />
    </button>
  )
}

export default IncreaseButton
