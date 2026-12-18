import ChevronLeftIcon from '../../../../components/Icons/ChevronLeftIcon/ChevronLeftIcon'
import styles from './DecreaseButton.module.css'

function DecreaseButton() {

  const onClick = event => {
    console.log('clicked decrease button')
    // decrease value
  }
  
  return (
    <button className={styles.decreaseButton} onClick={onClick} aria-label="Decrease">
      <ChevronLeftIcon />
    </button>
  )
}

export default DecreaseButton
