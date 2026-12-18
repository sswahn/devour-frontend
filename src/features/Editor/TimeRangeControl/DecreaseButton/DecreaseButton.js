import ChevronLeftIcon from '../../../../components/Icons/ChevronLeftIcon/ChevronLeftIcon'
import styles from './DecreaseButton.module.css'

function DecreaseButton({ id, decrease }) {

  const onClick = event => {
    decrease(id)
  }
  
  return (
    <button className={styles.decreaseButton} onClick={onClick} aria-label="Decrease">
      <ChevronLeftIcon size={16} />
    </button>
  )
}

export default DecreaseButton
