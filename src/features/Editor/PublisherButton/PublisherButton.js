import CircleRightIcon from '../../../components/icons/CircleRightIcon/CircleRightIcon'
import styles from './PublisherButton.module.css'

function PublisherButton({ openPublisher }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    openPublisher()
  }

  return (
    <button className={styles.publisherButton} onClick={onClick} type="button" aria-label="continue to publish video">
      <CircleRightIcon />
    </button>
  )
}

export default PublisherButton
