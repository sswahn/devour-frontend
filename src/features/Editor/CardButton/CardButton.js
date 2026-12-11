import PhotoFilmIcon from '../../../components/icons/PhotoFilmIcon/PhotoFilmIcon'
import styles from './CardButton.module.css'

function CardButton({ openMenu }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openMenu(event.target.id)
  }
  
  return (
    <button id="cardMenu" className={styles.cardButton} onClick={onClick} type="button" aria-haspopup="dialog" aria-label="open card menu">
      <PhotoFilmIcon />
    </button>
  )
}

export default CardButton
