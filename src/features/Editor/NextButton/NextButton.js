import CircleRightIcon from '../../../components/icons/CircleRightIcon/CircleRightIcon'
import styles from './NextButton.module.css'

function NextButton({ openPublisher }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openPublisher()
  }

  return (
    <button className={styles.nextButton} onClick={onClick} type="button" aria-label="continue to publish video">
      <CircleRightIcon />
    </button>
  )
}

export default NextButton
