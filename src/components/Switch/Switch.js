import styles from './Switch.module.css'

function Switch({ id = null, isClicked = false, setIsClicked }) {

  const onClick = event => {
    navigator.vibrate?.(50)
    setIsClicked(prev => !prev)
  }

  return (
    <button id={id} className={styles.toggleBtn} onClick={onClick} type="button" role="switch" aria-checked={isClicked} aria-label="Toggle setting">
      <span className={styles.thumb}></span>
    </button>
  )
}

export default Switch
