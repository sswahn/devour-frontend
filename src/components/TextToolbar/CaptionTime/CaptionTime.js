import { useState } from 'react'
import { toInteger, add, subtract } from '../../../utilities/math'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

const TIME_PATTERN = /^(?:(?:[0-5]?\d)(?:\.\d{1,2})?|60(?:\.0{1,2})?)$/

function CaptionTime({ start, end, onChange, duration }) {
  const [draft, setDraft] = useState(() => ({ start, end }))
  const [errors, setErrors] = useState({})

  const compare = (a, b) => {
    const left = toInteger(a)
    const right = toInteger(b)
    return left === right ? 0 : left > right ? 1 : -1
  }
  
  const rules = {
    required: value => value !== '',
    nonNegative: value => Number(value) >= 0,
    beforeDuration: (value, duration) => Number(value) < duration,
    withinDuration: (value, duration) => Number(value) <= duration,
    pattern: (value, pattern) => pattern.test(String(value)), // what is this doing?
    beforeEnd: (value, end) => Number(value) < end,
    afterStart: (value, start) => Number(value) > start,
    minDuration: (value, { otherValue, field, min }) =>
      compare(field === 'start'
        ? subtract(otherValue, value)
        : subtract(value, otherValue),
        min) >= 0
    /*minDuration: (value, {otherValue, field, min}) => 
      field === 'start' 
        ? otherValue - Number(value) >= min 
        : Number(value) - otherValue >= min */
  }

  const errorMessages = {
    required: () => 'This field is required.',
    nonNegative: () => 'Must be a non-negative number.',
    beforeDuration: () => 'Must begin before the video ends.',
    withinDuration: () => 'Must not exceed the video duration.',
    pattern: () => `Must be between 0 and 60 with up to two decimal places.`,
    beforeEnd: () => 'Must be before caption end time.',
    afterStart: () => 'Must be after caption start time.',
    minDuration: ({ min }) => `Caption duration must be at least ${min} second.`
  }

  const individualSchema = {
    start: {
      required: true,
      nonNegative: true,
      pattern: TIME_PATTERN,
      beforeDuration: duration,
    },
    end: {
      required: true,
      nonNegative: true,
      pattern: TIME_PATTERN,
      withinDuration: duration,
    }
  }

  const createComparisonSchema = (start, end) => ({
    start: {
      beforeEnd: end,
      minDuration: { otherValue: end, field: 'start', min: 1 }
    },
    end: {
      afterStart: start,
      minDuration: { otherValue: start, field: 'end', min: 1 }
    }
  })
  
  const validate = (value, field, schema) => {
    for (const [ruleKey, ruleValue] of Object.entries(schema[field])) {
      if (!rules[ruleKey](value, ruleValue)) {
        return { isValid: false, message: errorMessages[ruleKey](ruleValue) }
      }
    }
    return { isValid: true }
  }

  const normalizeTime = value => {
    if (value === '') {
      return value
    }
    return value
      .replace(/^\./, '0.')
      .replace(/\.$/, '')
  }
  
  const normalizeEvent = event => {
    const { id, value } = event.target
    const field = id === 'draftDuration' ? 'end' : id
    const newValue = id === 'draftDuration'
      ? add(draft.start, value)
      : value.trim()
    return { field, value: newValue }
  }

  const handleOnChange = event => {
    const { field, value } = normalizeEvent(event)
    setErrors(prev => {
      const next = { ...prev }
      delete next[field]
      return next
    })
    const nextDraft = { ...draft, [field]: value }
    setDraft(nextDraft)
    const first = validate(value, field, individualSchema) 
    if (!first.isValid) {
      return setErrors(prev => ({ ...prev, [field]: first.message }))
    }
    const comparisonSchema = createComparisonSchema(nextDraft.start, nextDraft.end)
    const second = validate(value, field, comparisonSchema)
    if (!second.isValid) {
      return setErrors(prev => ({ ...prev, [field]: second.message }))
    }
    onChange({ target: { id: field, value } })
  }

  const onBlur = event => {
    const { id, value } = event.target
    const newValue = normalizeTime(value)
    if (newValue === value) {
      return
    }
    setDraft(prev => ({ ...prev, [id]: newValue }))
  }
  // errors display nice, but doesnt stop user from just doing whatever.. need strict control.

  
  
  const formatDecimal = value => {
    if (value === '') {
      return
    }
    // removes trailing 0's from value: 2.00 => 2
    return String(value).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1')
  }
  
  // Protexts subtract from empty strings
  const draftDuration = draft.start === '' || draft.end === ''
      ? ''
      : subtract(draft.end, draft.start)
  
  return (
    <div className={styles.captionTime}>
      <Input
        id="start"
        inputMode="decimal"
        type="number" 
        step="any"
        label="Start"
        value={draft.start}
        error={errors.start}
        onChange={handleOnChange}
        onBlur={onBlur}
        required={true} />
      <Input
        id="end"
        inputMode="decimal"
        type="number" 
        step="any"
        label="End"
        value={draft.end}
        error={errors.end}
        onChange={handleOnChange}
        onBlur={onBlur}
        required={true} />

        {/* consider a slider component */}
      <div>
        <label htmlFor="draftDuration">
          {`Duration: ${formatDecimal(draftDuration === '' ? '' : draftDuration)} seconds`}
        </label>
        <input 
          id="draftDuration"
          value={draftDuration}
          onChange={handleOnChange} 
          type="range" 
          name="draftDuration" 
          min="1" 
          max={duration} 
          step=".01"
          aria-valuetext={draftDuration} />
      </div>
    </div>
  )
} 

export default CaptionTime
