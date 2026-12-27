import styles from './RangeSlider.module.css'

const STEP = 10_000
const MIN_GAP = 1_000_000

function RangeSlider({ min, max, duration, isLinked, onChange }) {
  const gap = Math.min(MIN_GAP, duration)

  const handleMinChange = event => {
    const value = Number(event.target.value)
    const width = max - min

    if (isLinked) {
      const nextMin = Math.min(value, duration - width)

      onChange({
        min: nextMin,
        max: nextMin + width
      })

      return
    }

    onChange({
      min: Math.min(value, max - gap),
      max
    })
  }

  const handleMaxChange = event => {
    const value = Number(event.target.value)
    const width = max - min

    if (isLinked) {
      const nextMax = Math.max(value, width)

      onChange({
        min: nextMax - width,
        max: nextMax
      })

      return
    }

    onChange({
      min,
      max: Math.max(value, min + gap)
    })
  }

  const left = (min / duration) * 100
  const right = (max / duration) * 100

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
        min={0}
        max={duration}
        step={STEP}
        value={min}
        onChange={handleMinChange}
        className={`${styles.thumb} ${styles.thumbLeft}`}
        aria-label="Minimum value"
      />

      <input
        type="range"
        min={0}
        max={duration}
        step={STEP}
        value={max}
        onChange={handleMaxChange}
        className={`${styles.thumb} ${styles.thumbRight}`}
        aria-label="Maximum value"
      />
    </div>
  )
}

export default RangeSlider
