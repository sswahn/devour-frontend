import { useState, useEffect, useRef } from 'react'
import './RangeSlider.css'

function RangeSlider({ value, min = 1, max = 100, step = 1, onChange, isLinked }) {
  const [minValue, setMinValue] = useState(min)
  const [maxValue, setMaxValue] = useState(max)
  const rangeRef = useRef(null)
  
  const handleMinChange = event => {
    const nextValue = Number(event.target.value)
    const delta = nextValue - minValue
    if (isLinked) {
      const nextMax = maxValue + delta
      if (nextMax > max) {
        return
      }
      setMinValue(nextValue)
      setMaxValue(nextMax)
    } else {
      setMinValue(Math.min(nextValue, maxValue - step))
    }
  }

  const handleMaxChange = event => {
    const nextValue = Number(event.target.value)
    const delta = nextValue - maxValue
    if (isLinked) {
      const nextMin = minValue + delta
      if (nextMin < min) {
        return
      }
      setMinValue(nextMin)
      setMaxValue(nextValue)
    } else {
      setMaxValue(Math.max(nextValue, minValue + step))
    }
  }

  const getPercent = value => ((value - min) / (max - min)) * 100

  useEffect(() => {
    const minPercent = getPercent(minValue)
    const maxPercent = getPercent(maxValue)

    rangeRef.current.style.left = `${minPercent}%`
    rangeRef.current.style.width = `${maxPercent - minPercent}%`
  }, [minValue, maxValue])

  useEffect(() => {
    onChange?.({ min: minValue, max: maxValue })
  }, [minValue, maxValue, onChange])

  return (
    <div className="slider-container">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={minValue}
        onChange={handleMinChange}
        className="thumb thumb--left"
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
        className="thumb thumb--right"
        aria-label="Maximum value"
      />

      <div className="slider">
        <div className="slider__track" />
        <div ref={rangeRef} className="slider__range" />

        <div className="slider__values">
          <span>{minValue}</span>
          <span>{maxValue}</span>
        </div>
      </div>
    </div>
  )
}

export default RangeSlider
