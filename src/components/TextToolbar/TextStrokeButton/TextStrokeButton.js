import TextStrokeIcon from '../../icons/TextStrokeIcon/TextStrokeIcon'
import styles from './TextStrokeButton.module.css'

function TextStrokeButton({ openDropdown }) {

  // this should open a dropdown, 
  // in which a slider for stroke width
  // and color picker for stroke color

  const onClick = event => {
    openDropdown(event.target.id)
    // setStyle(prev => ({ ...prev, WebkitTextStrokeWidth: '2px', WebkitTextStrokeColor: '#000000' }))
  }

  return (
    <button id="textStroke" className={styles.textStrokeButton} onClick={onClick} type="button" arial-label="text stroke">
      <TextStrokeIcon size={16} />
    </button>
  )
}

export default TextStrokeButton
