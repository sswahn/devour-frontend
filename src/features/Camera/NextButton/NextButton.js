import FileVideoIcon from '../../../components/Icons/FileVideoIcon/FileVideoIcon'
import styles from './NextButton.module.css'

function NextButton({ openEditor }) {

  const onClick = event => {    
    navigator.vibrate?.(50)
    openEditor()
  }
  
  return (
    <button className={styles.nextButton} onClick={onClick} type="button" aria-label="view footage">
      <FileVideoIcon />
    </button>
  )
}

export default NextButton
