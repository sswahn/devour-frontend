import TextStrokeIcon from '../../icons/TextStrokeIcon/TextStrokeIcon'
import styles from './TextStrokeButton.module.css'

function TextStrokeButton() {

  const onClick = event => {
    WebkitTextStrokeWidth: '2px'
    WebkitTextStrokeColor: '#000000'
  }

  return (
    <button className={styles.textStrokeButton} onClick={onClick} type="button" arial-label="text stroke">
      <TextStrokeIcon />
    </button>
  )
}

export default TextStrokeButton
