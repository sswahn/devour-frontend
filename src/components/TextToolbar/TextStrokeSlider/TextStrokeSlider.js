import styles from './TextStrokeSlider.module.css'

function TextStrokeSlider() {
  return (
    <div className={styles.textStrokeSlider}>
      <input range />
    </div>
  )
}

export default TextStrokeSlider
