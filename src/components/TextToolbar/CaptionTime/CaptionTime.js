import { useState } from 'react'
import Input from '../../Input/Input'
import styles from './CaptionTime.module.css'

function CaptionTime({ start, end, onChange, duration }) {
  const [draft, setDraft] = useState(() => ({ start, end }))
  const [errors, setErrors] = useState({})
  
  const rules = {
    required: value => value !== '',
    nonNegative: value => Number(value) >= 0,
    beforeDuration: (value, duration) => Number(value) < duration,
    withinDuration: (value, duration) => Number(value) <= duration,
    beforeEnd: (value, end) => Number(value) < end,
    afterStart: (value, start) => Number(value) > start,
    minDuration: (value, {otherValue, field, min}) => 
      field === 'start' 
        ? otherValue - Number(value) >= min 
        : Number(value) - otherValue >= min
  }

  const errorMessages = {
    required: () => 'This field is required.',
    nonNegative: () => 'Must be a non-negative number.',
    beforeDuration: () => 'Must begin before the video ends.',
    withinDuration: () => 'Must not exceed the video duration.',
    beforeEnd: () => 'Must be before caption end time.',
    afterStart: () => 'Must be after caption start time.',
    minDuration: ({ min }) => `Caption duration must be at least ${min} second.`
  }

  const individualSchema = {
    start: {
      required: true,
      nonNegative: true,
      beforeDuration: duration
    },
    end: {
      required: true,
      nonNegative: true,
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

  const handleOnChange = event => {
    // errormessage should reset immediately once user attempts changes.
    // however the previous error message always remains, for some reason.
    // error messages can update as the occur, but the last one always remains.
    const { id, value } = event.target
    const newId = id === 'draftDuration' ? 'end' : id
    setDraft(prev => ({ ...prev, [newId]: value }))
    setErrors(prev => {
      const next = { ...prev }
      delete next[newId]
      return next
    })
    const newValue = id === 'draftDuration' ? Number(draft.start) + Number(value) : value.trim()
    const first = validate(newValue, newId, individualSchema) 
    if (!first.isValid) {
      return setErrors({ [newId]: first.message })
    }
    const nextStart = newId === 'start' ? newValue : draft.start
    const nextEnd = newId === 'end' ? newValue : draft.end
    const comparisonSchema = createComparisonSchema(nextStart, nextEnd)
    const second = validate(newValue, newId, comparisonSchema)
    if (!second.isValid) {
      return setErrors({ [newId]: second.message })
    }
    onChange({
      target: {
        id: newId,
        value: newValue
      }
    })
  }

  // consider a slider along with inputs

  // the display needs to use a draft until validated.
  // it doesnt update properly due to not reaching onChange.
  // so setDraft -> validate -> onChange
  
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
        required={true} />

        {/* consider a slider component */}
      <div>
        <label htmlFor="draftDuration">
          {`Duration: ${draft.end - draft.start} seconds`}
        </label>
        <input 
          id="draftDuration"
          value={draft.end - draft.start}
          onChange={handleOnChange} 
          type="range" 
          name="draftDuration" 
          min="1" 
          max={duration} 
          step=".01"
          aria-valuetext={draft.end - draft.start} />
      </div>
    </div>
  )
} 

export default CaptionTime
