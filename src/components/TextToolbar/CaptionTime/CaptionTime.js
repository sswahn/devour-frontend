import { useState } from 'react'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

function CaptionTime({ start, end, onChange, duration }) {
  const [errors, setErrors] = useState({})

    // check min/max for each,

    // maximum of 42 characters per line, 2 lines max
    // and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.

  
  const validateStart = value => {
    if (!value) {
      throw new Error('Caption start time is required')
    }
    if (value < 0) {
      throw new Error('Caption start time must be a non-negative number.') // should these be called subtitles? :P
    }
    if (value >= end) {
      throw new Error('Caption start time must be before caption end time.')
    }
    if (end - value < 1) {
      throw new Error('Caption duration must be at least one second.')
    }
  }

  const validateEnd = value => {
    if (!value) {
      throw new Error('Caption end time is required')
    }
    if (value <= start) {
      throw new Error('Caption end time must be after caption start time.')
    }
    if (value > duration) {
      throw new Error('Caption end time exceeds the video duration.')
    }
    if (value - start < 1) {
      throw new Error('Caption duration must be at least one second.')
    }
  }

  // debounce these onchange methods
  const onStartChange = event => {
    try {
      validateStart(event.target.value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }

  const onEndChange = event => {
    try {
      validateEnd(event.target.value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }
  
  return (
    <div className={styles.captionTime}>
      <Input
        id="start"
        inputMode="decimal"
        type="number" 
        step="any"
        label="Start"
        value={start.toFixed(2)}
        error={errors.start}
        onChange={onStartChange}
        required />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={end.toFixed(2)}
        error={errors.end}
        onChange={onEndChange}
        required />
    </div>
  )
} 

export default CaptionTime
