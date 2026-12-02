import { useEffect, useRef, useState } from 'react'
import {
  hexToHsv,
  hsvToHex,
  normalizeColor,
  DEFAULT_COLOR,
} from '../../../utilities/color'
import styles from './ColorPicker.module.css'

const DEFAULT_MODES = [
  { id: 'font', label: 'Font' },
  { id: 'background', label: 'Background' },
  { id: 'stroke', label: 'Stroke' },
]

function ColorPicker({
  mode = 'font',
  modes = DEFAULT_MODES,
  colors = {},
  onModeChange,
  onColorChange,
}) {
  const color = colors[mode] || DEFAULT_COLOR

  const [hsv, setHsv] = useState(() => {
    return hexToHsv(normalizeColor(color)) || hexToHsv(DEFAULT_COLOR)
  })

  const [hexInput, setHexInput] = useState(() =>
    normalizeColor(color).toUpperCase()
  )

  const swatchRef = useRef(null)
  const hsvRef = useRef(hsv)
  const isDragging = useRef(false)

  hsvRef.current = hsv // flagged for deletion

  const updateColor = nextHsv => {
    const hex = hsvToHex(nextHsv)

    hsvRef.current = nextHsv
    setHsv(nextHsv)
    setHexInput(hex)

    onColorChange?.(mode, hex)
  }
  
  useEffect(() => {
    const nextHsv =
      hexToHsv(normalizeColor(color)) ||
      hexToHsv(DEFAULT_COLOR)

    setHsv(nextHsv)
    setHexInput(normalizeColor(color).toUpperCase())
    hsvRef.current = nextHsv
  }, [color])

  useEffect(() => {
    const handlePointerMove = event => {
      if (!isDragging.current || !swatchRef.current) {
        return
      }

      const rect = swatchRef.current.getBoundingClientRect()

      const x = Math.max(
        0,
        Math.min(event.clientX - rect.left, rect.width)
      )

      const y = Math.max(
        0,
        Math.min(event.clientY - rect.top, rect.height)
      )

      const nextHsv = {
        ...hsvRef.current,
        s: Math.round((x / rect.width) * 100),
        v: Math.round(100 - (y / rect.height) * 100),
      }

      updateColor(nextHsv)
    }

    const handlePointerUp = () => {
      isDragging.current = false
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [])

  const handlePointerDown = event => {
    if (!swatchRef.current) {
      return
    }

    isDragging.current = true

    const rect = swatchRef.current.getBoundingClientRect()

    const x = Math.max(
      0,
      Math.min(event.clientX - rect.left, rect.width)
    )

    const y = Math.max(
      0,
      Math.min(event.clientY - rect.top, rect.height)
    )

    updateColor({
      ...hsvRef.current,
      s: Math.round((x / rect.width) * 100),
      v: Math.round(100 - (y / rect.height) * 100),
    })
  }

  const handleHueChange = event => {
    updateColor({
      ...hsv,
      h: Number(event.target.value),
    })
  }

  const handleAlphaChange = event => {
    updateColor({
      ...hsv,
      a: Number(event.target.value),
    })
  }

  const handleHexChange = event => {
    let value = event.target.value

    if (!value.startsWith('#')) {
      value = `#${value}`
    }

    value = value.toUpperCase()

    setHexInput(value)

    const nextHsv = hexToHsv(value)

    if (!nextHsv) {
      return
    }

    hsvRef.current = nextHsv
    setHsv(nextHsv)

    onColorChange?.(mode, value)
  }

  const handleReset = () => {
    const resetColor =
      mode === 'background'
        ? 'transparent'
        : DEFAULT_COLOR

    const nextHsv =
      hexToHsv(normalizeColor(resetColor)) ||
      hexToHsv(DEFAULT_COLOR)

    hsvRef.current = nextHsv
    setHsv(nextHsv)
    setHexInput(normalizeColor(resetColor).toUpperCase())

    onColorChange?.(mode, resetColor)
  }

  const currentHex = hsvToHex(hsv)
  const hueColor = `hsl(${hsv.h}, 100%, 50%)`

  const selectedMode =
    modes.find(item => item.id === mode) || modes[0]

  return (
    <div className={styles.colorPicker}>
      <div className={styles.header}>
        <div className={styles.description}>
          {selectedMode?.label}
        </div>

        <select
          className={styles.mode}
          value={mode}
          onChange={event =>
            onModeChange?.(event.target.value)
          }
        >
          {modes.map(item => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div
        ref={swatchRef}
        className={styles.swatch}
        onPointerDown={handlePointerDown}
        style={{
          backgroundColor: hueColor,
        }}
      >
        <div className={styles.swatchWhite} />
        <div className={styles.swatchBlack} />

        <div
          className={styles.thumb}
          style={{
            left: `${hsv.s}%`,
            top: `${100 - hsv.v}%`,
            backgroundColor: currentHex,
          }}
        />
      </div>

      <div className={styles.sliderGroup}>
        <div className={styles.sliderLabel}>
          <span>Hue</span>
          <span>{hsv.h}°</span>
        </div>

        <input
          className={styles.sliderHue}
          type="range"
          min="0"
          max="359"
          value={hsv.h}
          onChange={handleHueChange}
        />
      </div>

      <div className={styles.sliderGroup}>
        <div className={styles.sliderLabel}>
          <span>Opacity</span>
          <span>{Math.round(hsv.a * 100)}%</span>
        </div>

        <div
          className={styles.alphaSlider}
          style={{
            '--alpha-color': currentHex,
          }}
        >
          <input
            className={styles.sliderAlpha}
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={hsv.a}
            onChange={handleAlphaChange}
          />
        </div>
      </div>

      <div className={styles.controls}>
        <div
          className={styles.preview}
          style={{
            backgroundColor: currentHex,
          }}
        />

        <input
          className={styles.input}
          type="text"
          value={hexInput}
          onChange={handleHexChange}
          maxLength={9}
          placeholder="#000000"
        />

        <button
          type="button"
          className={styles.btn}
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default ColorPicker
