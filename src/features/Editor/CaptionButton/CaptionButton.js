import Button from '../../../components/Button/Button'
import SubtitleIcon from '../../../components/icons/SubtitleIcon/SubtitleIcon'
import styles from './CaptionButton.module.css'

function TextButton({ openMenu }) {

  const onClick = event => {
    openMenu('textMenu')
  }
  
  return (
    <button onClick={onClick} aria-haspopup="dialog">
      <SubtitleIcon />
      <span>Text</span>
    </button>
  )
}

export default TextButton
