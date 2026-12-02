import styles from './TextStrokeSlider.module.css'

function TextStrokeSlider() {
  return (
    <div className={styles.textStrokeSlider}>
      <div>
        <label htmlFor="fontSize">
          {`Font Size: ${fontSize}`}
        </label>
        <input 
          id="fontSize"
          value={parseInt(fontSize)}
          onChange={onChange} 
          type="range" 
          name="fontSize" 
          min="12" 
          max="48" 
          aria-valuetext={fontSize} />
      </div>
      <div>
        <label htmlFor="lineHeight">
          {`Line Height: ${lineHeight}`}
        </label>
        <input 
          id="lineHeight"
          value={parseInt(lineHeight)}
          onChange={onChange} 
          type="range" 
          name="lineHeight" 
          min="12" 
          max="48" 
          aria-valuetext={lineHeight} />
      </div>
    </div>
  )
}

export default TextStrokeSlider
