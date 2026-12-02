import styles from './TextStrokeSlider.module.css'

function TextStrokeSlider({ WebkitTextStrokeWidth, setWebkitTextStrokeWidth }) {
  
  //  WebkitTextStrokeWidth: '0px',
  //  WebkitTextStrokeColor: '#FFFFFF' // default to white, let width 0px remove it

  const onChange = event => {
    
  }
  
  return (
    <div className={styles.textStrokeSlider}>
      <div>
        <label htmlFor="WebkitTextStrokeWidth">
          {`Stroke Width: ${WebkitTextStrokeWidth}`}
        </label>
        <input 
          id="WebkitTextStrokeWidth"
          name="WebkitTextStrokeWidth" 
          value={parseInt(WebkitTextStrokeWidth)}
          onChange={onChange} 
          type="range" 
          min="0" 
          max="10" 
          step="0.1" 
          aria-valuetext={WebkitTextStrokeWidth} />
      </div>
      <div>
        <label htmlFor="lineHeight">
          {`Stroke Opacity: ${}`}
        </label>
        <input 
          id="lineHeight"
          value={parseInt()}
          onChange={onChange} 
          type="range" 
          name="lineHeight" 
          min="12" 
          max="48" 
          aria-valuetext={} />
      </div>
    </div>
  )
}

export default TextStrokeSlider
