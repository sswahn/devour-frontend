import { useState, useEffect } from 'react'
import { add, subtract } from '../../../utilities/math'
import { parseTime } from '../../../utilities/time'
import { createIndividualSchema, createComparisonSchema } from './schema'
import { validator } from './validator'
import TimeInput from './TimeInput/TimeInput'
import LinkButton from './LinkButton/LinkButton'
import RangeSlider from './RangeSlider/RangeSlider'
import styles from './TimeRangeControl.module.css'

function TimeRangeControl({ start, end, duration, seek, setTimeRange }) {
  const [draft, setDraft] = useState(() => ({ start, end }))
  const [errors, setErrors] = useState({})

  const increment = id => {
    // setDraft(prev => ({ ...prev, [id]: add(prev[id], 0.01) }))
    setDraft(prev => ({ ...prev, [id]: parseTime(prev[id]) + 10 }))
  }
  
  const decrement = id => {
    // setDraft(prev => ({ ...prev, [id]: subtract(prev[id], 0.01) }))
    setDraft(prev => ({ ...prev, [id]: parseTime(prev[id]) - 10 }))
  }
  
  const normalizeEvent = event => {
    const { id, value } = event.target
    const newValue = value.split(':').at(1).trim()
    return { field: id, value: newValue }
  }

  const onChange = event => {
    const { field, value } = normalizeEvent(event)
    setErrors(prev => {
      const next = { ...prev }
      delete next[field]
      return next
    })
    const nextDraft = { ...draft, [field]: value }
    setDraft(nextDraft)
    const individualSchema = createIndividualSchema(duration) // needs to validate isNumber 
    const first = validator(value, field, individualSchema) 
    if (!first.isValid) {
      return setErrors(prev => ({ ...prev, [field]: first.message }))
    }
    const comparisonSchema = createComparisonSchema(nextDraft.start, nextDraft.end)
    const second = validator(value, field, comparisonSchema)
    if (!second.isValid) {
      return setErrors(prev => ({ ...prev, [field]: second.message }))
    }
    setTimeRange({ target: { id: field, value } })
  }

  const handleSliderChange = data => {
    // slider only needs to change draft/ input values, 
    // which will trigger onChange validation
    setDraft({ start: data.min, end: data.max })
  }

  // Protexts subtract from empty strings
  const draftDuration = draft.start === '' || draft.end === '' ? '' : subtract(draft.end, draft.start)

  useEffect(() => { // should probably be where state is defined (parent)
    seek(start)
  }, [start])
  
  return (
    <div className={styles.timeRangeControl}>
      <TimeInput
        id="start"
        label="Start"
        value={`00:${draft.start}`}
        error={errors.start}
        increment={increment}
        decrement={decrement}
        onChange={onChange}
        required={true} 
      />
      <LinkButton duration={draftDuration} />
      <TimeInput
        id="end"
        label="End"
        value={`00:${draft.end}`}
        error={errors.end}
        increment={increment}
        decrement={decrement}
        onChange={onChange}
      />
     
      {/*

       <RangeSlider value={draftDuration} max={duration} onChange={handleSliderChange} />
      
      <div>
        <label htmlFor="draftDuration">
          {`Duration: ${formatedDuration}s`}
        </label>
        <input 
          id="draftDuration"
          value={draftDuration}
          onChange={onChange} 
          type="range" 
          name="draftDuration" 
          min="1" 
          max={duration} 
          step=".01"
          aria-valuetext={draftDuration} />
      </div> */}
    </div>
  )
} 

export default TimeRangeControl
