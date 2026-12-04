import { useState } from 'react'
import * as validator from '../../../utilities/validators'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

  const debounce = (func, delay = 300) => {
    let timeoutId
    return (...args) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        func(...args)
      }, delay)
    }
  }

function CaptionTime({ start, end, onChange, duration }) {
  const [errors, setErrors] = useState({})

    // check min/max for each,

    // maximum of 42 characters per line, 2 lines max
    // and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.

  // need the validator here as well, to avoid crazy opening of dropdown to view error.
  // isolate all related logic here.

  const baseValidation = value => {
    if (value === '') {
      throw new Error('Time is required')
    }
    if (value < 0) {
      throw new Error('Time must be a non-negative number.')
    }
    if (value >= duration) {
      throw new Error('Time must not exceed the video duration.')
    }
  }

  // consider a slider along with inputs
  
  const validateStart = value => {
    baseValidation(value)
    if (end === '') {
      throw new Error('End time is required.')
    }
    if (value >= end) {
      throw new Error('Start time must be before caption end time.')
    }
    if (end && Number((end - value).toFixed(3)) < 1) {
      throw new Error('Duration must be at least one second.')
    }
  }

  const validateEnd = value => {
    baseValidation(value)
    if (start === '') {
      throw new Error('Start time is required.')
    }
    if (value <= start) {
      throw new Error('End time must be after caption start time.')
    }

    if (Number((value - start).toFixed(3)) < 1) {
      throw new Error('Duration must be at least one second.')
    }
  }

  const onStartChange = debounce(event => {
    try {
      const value = event.target.value
      validateStart(value)
      validator.editor.start(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  })

  const onEndChange = debounce(event => {
    try {
      const value = event.target.value
      validateEnd(value)
      validator.editor.end(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  })
  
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
