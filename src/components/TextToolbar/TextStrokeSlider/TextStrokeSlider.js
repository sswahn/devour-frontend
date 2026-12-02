import { hexToRgb, rgbToHex } from '../../../utilities/color'
import styles from './TextStrokeSlider.module.css'

function TextStrokeSlider({ WebkitTextStrokeWidth, WebkitTextStrokeColor, setStyle }) {
  const color = hexToRgb(WebkitTextStrokeColor)
  const opacity = color?.a ?? 1
  const strokeWidth = parseFloat(WebkitTextStrokeWidth) || 0

  const onChange = ({ target: { id, value } }) => {
    if (id === 'WebkitTextStrokeWidth') {
      return setStyle(prev => ({ ...prev, [id]: `${value}px` }))
    }

    if (!color) {
      return
    }

    setStyle(prev => ({ ...prev, [id]: rgbToHex({ ...color, a: Number(value) }) }))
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
          value={strokeWidth}
          onChange={onChange}
          type="range"
          min="0"
          max="10"
          step="0.1"
          aria-valuetext={WebkitTextStrokeWidth} />
      </div>
      <div>
        <label htmlFor="WebkitTextStrokeColor">
          {`Stroke Opacity: ${Math.round(opacity * 100)}%`}
        </label>
        <input
          id="WebkitTextStrokeColor"
          name="WebkitTextStrokeColor"
          value={opacity}
          onChange={onChange}
          type="range"
          min="0"
          max="1"
          step="0.01"
          aria-valuetext={`${Math.round(opacity * 100)}%`} />
      </div>
    </div>
  )
}

export default TextStrokeSlider
