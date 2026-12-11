import PhotoFilmIcon from '../../../components/icons/PhotoFilmIcon/PhotoFilmIcon'
import styles from './CardsButton.module.css'

function CardsButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }
  
  return (
    <button id="cardMenu" className={styles.cardsButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="open card menu">
      <PhotoFilmIcon />
    </button>
  )
}

export default CardsButton
