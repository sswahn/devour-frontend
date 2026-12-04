import { useState } from 'react'
import useDebounce from '../../../hooks/useDebounce'
import * as validator from '../../../utilities/validators'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

const validation = {
  start: {
    required: true,
    isNumber: true,
    nonNegative: true,
    beforeDuration: duration,
    beforeEnd: end,
    minDuration: { other: start, min: 1 }
  },
  end: {
    required: true,
    isNumber: true,
    nonNegative: true,
    withinDuration: duration,
    afterStart: start,
    minDuration: { other: start, min: 1 }
  }
}

const errorMessages = {
  required: () => 'This field is required.',
  isNumber: () => 'Value must be a valid number.',
  nonNegative: () => `Must be at least ${min} characters.`,
  withinDuration: () => `Must be no more than ${max} characters.`,
  afterStart: () => `Must contain at least ${min} digits.`,
  minDuration: () => `Must contain no more than ${max} digits.`
}

const validate = (value, schema) => {
  for (const [name, param] of Object.entries(schema)) {
    if (!rules[name](value, param)) {
      const message = messages[name]
      throw new Error(
        typeof message === 'function' ? message(param) : message
      )
    }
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
      throw new Error('Time must be a non-negative number.') // errors need fields!!
    }
    if (value >= duration) {
      throw new Error('Time must not exceed the video duration.')
    }
  }

  // consider a slider along with inputs


  // use onBlur to validate other input in current input
  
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

  const onStartChange = useDebounce(event => {
    try {
      const value = Number(event.target.value)
      validateStart(value)
      validator.editor.start(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }, 300)

  const onEndChange = useDebounce(event => {
    try {
      const value = Number(event.target.value)
      validateEnd(value)
      validator.editor.end(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }, 300)
  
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
        required={true} />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={end.toFixed(2)}
        error={errors.end}
        onChange={onEndChange}
        required={true} />
    </div>
  )
} 

export default CaptionTime
