import styles from './FontSizeSlider.module.css'

function FontSizeSlider({ fontSize, setFontSize }) {

  const onChange = event => {
    setFontSize(prev => ({ ...prev, fontSize: `${event.target.value}px` }))
  }

  // consider adding line height slider as well.
  
  return (
    <div>
      <div className={styles.fontSizeSlider}>
        <label htmlFor="font-size-slider">
          {`Font Size: ${fontSize}`}
        </label>
        <input 
          id="font-size-slider"
          value={parseInt(fontSize)}
          onChange={onChange} 
          type="range" 
          name="fontSize" 
          min="12" 
          max="48" 
          aria-valuetext={fontSize} />
      </div>
      <div className={styles.fontSizeSlider}>
        <label htmlFor="line-height-slider">
          {`Line Height: ${lineHeight}`}
        </label>
        <input 
          id="line-height-slider"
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

export default FontSizeSlider
