import Button from '../../../components/Button/Button'
import TextIcon from '../../../components/icons/TextIcon/TextIcon'
import styles from './CaptionButton.module.css'

function TextButton({ openMenu }) {

  const onClick = event => {
    openMenu('textMenu')
  }
  
  return (
    <button onClick={onClick} aria-haspopup="dialog">
      <TextIcon />
      <span>Text</span>
    </button>
  )
}

export default TextButton
