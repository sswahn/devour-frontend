import { useState, useEffect, useRef } from 'react'
import './RangeSlider.css'

const step = 1

function RangeSlider({ min, max, isLinked, onChange }) {
  const [minValue, setMinValue] = useState(() => min)
  const [maxValue, setMaxValue] = useState(() => max)

  const rangeRef = useRef(null)

  const getPercent = value => ((value - min) / (max - min)) * 100

  const handleMinChange = event => {
    setMinValue(Math.min(Number(event.target.value), maxValue - step))
  }

  const handleMaxChange = event => {
    setMaxValue(Math.max(Number(event.target.value), minValue + step))
  }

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
