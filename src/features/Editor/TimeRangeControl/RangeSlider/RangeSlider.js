import { useState } from 'react'
import styles from './RangeSlider.module.css'

const STEP = 10_000
const MIN_GAP = 1_000_000

function RangeSlider({ min, max, isLinked, onChange }) {
  const [minValue, setMinValue] = useState(min)
  const [maxValue, setMaxValue] = useState(max)

  const gap = Math.min(MIN_GAP, max - min)

  const handleMinChange = event => {
    const value = Number(event.target.value)
    let nextMin = value
    let nextMax = maxValue

    if (isLinked) {
      const width = maxValue - minValue
      nextMin = Math.max(min, Math.min(value, max - width))
      nextMax = nextMin + width
    } else {
      nextMin = Math.max(min, Math.min(value, maxValue - gap))
    }

    setMinValue(nextMin)
    setMaxValue(nextMax)
    onChange({ min: nextMin, max: nextMax })
  }

  const handleMaxChange = event => {
    const value = Number(event.target.value)
    let nextMin = minValue
    let nextMax = value

    if (isLinked) {
      const width = maxValue - minValue
      nextMax = Math.max(min + width, Math.min(value, max))
      nextMin = nextMax - width
    } else {
      nextMax = Math.max(minValue + gap, Math.min(value, max))
    }

    setMinValue(nextMin)
    setMaxValue(nextMax)
    onChange({ min: nextMin, max: nextMax })
  }

  const range = max - min
  const left = ((minValue - min) / range) * 100
  const right = ((maxValue - min) / range) * 100

  return (
    <div className={styles.sliderContainer}>
      <div className={styles.sliderTrack} />
      <div className={styles.sliderRange} style={{left: `${left}%`, width: `${right - left}%`}} />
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
