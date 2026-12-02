import styles from './TextStrokeSlider.module.css'

function TextStrokeSlider({ WebkitTextStrokeWidth, setWebkitTextStrokeWidth }) {
  
  //  WebkitTextStrokeWidth: '0px',
  //  WebkitTextStrokeColor: '#FFFFFF' // default to white, let width 0px remove it

  const onChange = ({ target: { id, value } }) => {
    setWebkitTextStrokeWidth(prev => ({ ...prev, [id]: value }))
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
        <label htmlFor="WebkitTextStrokeColor">
          {`Stroke Opacity: ${WebkitTextStrokeColor}`}
        </label>
        <input 
          id="WebkitTextStrokeColor"
          name="WebkitTextStrokeColor" 
          value={parseInt(WebkitTextStrokeColor)}
          onChange={onChange} 
          type="range" 
          min="0" 
          max="1" 
          step="0.01"
          aria-valuetext={WebkitTextStrokeColor} />
      </div>
    </div>
  )
}

export default TextStrokeSlider
