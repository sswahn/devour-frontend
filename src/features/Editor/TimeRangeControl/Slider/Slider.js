import React, { useState, useEffect, useRef, useCallback } from 'react';
import './RangeSlider.css';

export default function RangeSlider({ min = 1, max = 100, step = 1, onChange }) {
  const [minVal, setMinVal] = useState(min);
  const [maxVal, setMaxVal] = useState(max);
  const rangeRef = useRef(null);

  // Convert value to percentage for CSS positioning
  const getPercent = useCallback(
    (value) => Math.round(((value - min) / (max - min)) * 100),
    [min, max]
  );

  // Update the highlighted range bar width and position
  useEffect(() => {
    const minPercent = getPercent(minVal);
    const maxPercent = getPercent(maxVal);

    if (rangeRef.current) {
      rangeRef.current.style.left = `${minPercent}%`;
      rangeRef.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [minVal, maxVal, getPercent]);

  // Notify parent component of changes
  useEffect(() => {
    if (onChange) {
      onChange({ min: minVal, max: maxVal });
    }
  }, [minVal, maxVal, onChange]);

  return (
    <div className="slider-container">
      {/* Left Handle */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={minVal}
        onChange={(event) => {
          const value = Math.min(Number(event.target.value), maxVal - step);
          setMinVal(value);
        }}
        className="thumb thumb--left"
        style={{ zIndex: minVal > max - 10 ? 5 : 3 }}
        aria-label="Minimum value"
      />

      {/* Right Handle */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={maxVal}
        onChange={(event) => {
          const value = Math.max(Number(event.target.value), minVal + step);
          setMaxVal(value);
        }}
        className="thumb thumb--right"
        aria-label="Maximum value"
      />

      {/* Visual Track & Active Range Highlight */}
      <div className="slider">
        <div className="slider__track" />
        <div ref={rangeRef} className="slider__range" />
        <div className="slider__values">
          <span>{minVal}</span>
          <span>{maxVal}</span>
        </div>
      </div>
    </div>
  );
}
