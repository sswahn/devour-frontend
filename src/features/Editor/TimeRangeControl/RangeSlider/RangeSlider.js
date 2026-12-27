import { useState, useEffect } from 'react'
import styles from './RangeSlider.module.css'

const STEP = 10_000

function RangeSlider({ min, max, isLinked, onChange }) {
  const [minValue, setMinValue] = useState(min)
  const [maxValue, setMaxValue] = useState(max)

  const handleMinChange = event => {
    const value = Number(event.target.value)

    setMinValue(Math.min(value, maxValue - STEP))
  }

  const handleMaxChange = event => {
    const value = Number(event.target.value)

    setMaxValue(Math.max(value, minValue + STEP))
  }

  useEffect(() => {
    onChange({ min: minValue, max: maxValue })
  }, [minValue, maxValue, onChange])

  const range = max - min
  const left = ((minValue - min) / range) * 100
  const right = ((maxValue - min) / range) * 100

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.sliderTrack} />

      <div
        className={styles.sliderRange}
        style={{
          left: `${left}%`,
          width: `${right - left}%`
        }}
      />

      <input
        type="range"
        min={min}
        max={max}
        step={STEP}
        value={minValue}
        onChange={handleMinChange}
        className={`${styles.thumb} ${styles.thumbLeft}`}
        aria-label="Minimum value"
      />

      <input
        type="range"
        min={min}
        max={max}
        step={STEP}
        value={maxValue}
        onChange={handleMaxChange}
        className={`${styles.thumb} ${styles.thumbRight}`}
        aria-label="Maximum value"
      />
    </div>
  )
}

export default RangeSlider
