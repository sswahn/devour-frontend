import Button from '../../../components/Button/Button'
import PhotoFilmIcon from '../../../components/icons/PhotoFilmIcon/PhotoFilmIcon'
import styles from './CardButton.module.css'

function CardButton({ openMenu }) {

  const onClick = event => {
    openMenu('cardMenu')
  }
  
  return (
    <Button onClick={onClick} aria-haspopup="dialog" aria-label="open card menu">
      <PhotoFilmIcon />
      <span>Card</span>
    </Button>
  )
}

export default CardButton
