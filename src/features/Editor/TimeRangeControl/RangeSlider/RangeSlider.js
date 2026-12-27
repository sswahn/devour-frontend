import { useState, useEffect, useRef } from 'react'
import styles from './RangeSlider.module.css'

const step = 10_000

function RangeSlider({ min, max, isLinked, onChange }) { // min/max are microseconds
  const [minValue, setMinValue] = useState(() => min)
  const [maxValue, setMaxValue] = useState(() => max)
  const rangeRef = useRef(null)

  const handleMinChange = event => {
    setMinValue(Math.min(Number(event.target.value), maxValue - step))
  }

  const handleMaxChange = event => {
    setMaxValue(Math.max(Number(event.target.value), minValue + step))
  }

  useEffect(() => {
    onChange({ min: minValue, max: maxValue })
  }, [minValue, maxValue, onChange])

  return (
    <div className={styles.sliderContainer}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={minValue}
        onChange={handleMinChange}
        className={`${styles.thumb} ${styles.thumbLeft}`}
        style={{ zIndex: minValue > max - 10 ? 5 : 3 }}
        aria-label="Minimum value"
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={maxValue}
        onChange={handleMaxChange}
        className={`${styles.thumb} ${styles.thumbRight}`}
        aria-label="Maximum value"
      />
    </div>
  )
}

export default RangeSlider
