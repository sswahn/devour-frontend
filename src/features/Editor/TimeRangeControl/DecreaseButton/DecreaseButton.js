import ChevronLeftIcon from '../../../../components/Icons/ChevronLeftIcon/ChevronLeftIcon'
import styles from './DecreaseButton.module.css'

function DecreaseButton({ decrease }) {

  const onClick = event => {
    decrease()
  }
  
  return (
    <button className={styles.decreaseButton} onClick={onClick} aria-label="Decrease">
      <ChevronLeftIcon size={16} />
    </button>
  )
}

export default DecreaseButton
