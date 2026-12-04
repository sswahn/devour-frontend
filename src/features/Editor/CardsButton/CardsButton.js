import LayerGroupIcon from '../../../components/Icons/LayerGroupIcon/LayerGroupIcon'
import styles from './CardsButton.module.css'

function CardsButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.value)
  }
  
  return (
    <button id="cardsMenu" className={styles.cardsButton} onClick={onClick} type="button" aria-label="open card menu">
      <LayerGroupIcon />
    </button>
  )
}

export default CardsButton
