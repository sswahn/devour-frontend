import TextStrokeIcon from '../../Icons/TextStrokeIcon/TextStrokeIcon'
import styles from './TextStrokeButton.module.css'

function TextStrokeButton() {

  const onClick = event => {
    
  }

  return (
    <button className={styles.textStrokeButton} onClick={onClick} type="button" arial-label="text stroke">
      <TextStrokeIcon />
    </button>
  )
}

export default TextStrokeButton
