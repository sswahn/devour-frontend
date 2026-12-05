import { useState } from 'react'
import useDebounce from '../../../hooks/useDebounce'
import * as validator from '../../../utilities/validators'
import { errorHandler } from '../../../utilities/errorHandler'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

// check min/max for each,
// maximum of 42 characters per line, 2 lines max
// and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.

function CaptionTime({ start, end, onChange, duration }) {
  const [errors, setErrors] = useState({})
  // consider a slider along with inputs
  // use onBlur to validate other input in current input
  
  const rules = {
    required: value => value !== '',
    isNumber: value => Number.isFinite(value),
    nonNegative: value => value >= 0,
    beforeDuration: (value, duration) => value < duration,
    withinDuration: (value, duration) => value <= duration,
    beforeEnd: (value, end) => value < end,
    afterStart: (value, end) => value > start,
    minDuration: (value, { start, end, min }) => end - value >= min
  }

  const errorMessages = {
    required: 'This field is required.',
    isNumber: 'Value must be a valid number.',
    nonNegative: 'Must be a non-negative number.',
    beforeDuration: 'Must be before the video ends.',
    withinDuration: 'Must not exceed the video duration.',
    beforeEnd: 'Must be before caption end time.',
    afterStart: 'Must be after caption start time.',
    minDuration: ({ min }) => `Caption duration must be at least ${min} second.`
  }

  const schema = {
    start: {
      required: true, // must execute first
      isNumber: true,
      nonNegative: true,
      beforeDuration: duration,
      beforeEnd: end,
      minDuration: { start, end, min: 1 }
    },
    end: {
      required: true, // must execute first
      isNumber: true,
      nonNegative: true,
      withinDuration: duration,
      afterStart: start,
      minDuration: { start, end, min: 1 }
    }
  }
  
  const validate = (value, field) => {
    for (const [ruleKey, ruleValue] of Object.entries(schema[field])) {
      if (!rules[ruleKey](value, ruleValue)) {
        const message = errorMessages[ruleKey]
  
        throw Object.assign(new Error(
          typeof message === 'function' ? message(ruleValue) : message
        ), {
          name: 'ValidationError',
          field
        })
      }
    }
  }

  const onStartChange = useDebounce(event => {
    try {
      setErrors({})
      const value = Number(event.target.value)
      validate(value, 'start')
      validator.editor.start(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }, 300)

  const onEndChange = useDebounce(event => {
    try {
      setErrors({})
      const value = Number(event.target.value)
      validate(value, 'end')
      validator.editor.end(value)
      onChange(event)
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }, 300)

  const onStartBlur = event => {
    try {
      const value = Number(event.target.value)
      validate(value, 'start')
      validate(end, 'end')
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }

  const onEndBlur = event => {
    try {
      const value = Number(event.target.value)
      validate(value, 'end')
      validate(start, 'start')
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
        onBlur={onStartBlur}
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
        onBlur={onEndBlur}
        required={true} />
    </div>
  )
} 

export default CaptionTime
