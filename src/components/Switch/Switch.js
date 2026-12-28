import styles from './Switch.module.css'

function Switch() {
  return (
    <div className={styles.switch}>
      <label class="switch">
        <input type="checkbox" aria-label="Toggle setting" />
        <span class="slider"></span>
      </label>
    </div>
  )
}

export default Switch
