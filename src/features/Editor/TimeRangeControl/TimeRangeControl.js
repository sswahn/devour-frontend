import { useState } from 'react'
import { add, subtract } from '../../../utilities/math'
import { createIndividualSchema, createComparisonSchema } from './schema'
import { validator } from './validator'
import TimeInput from './TimeInput/TimeInput'
import LinkButton from './LinkButton/LinkButton'
import RangeSlider from './RangeSlider/RangeSlider'
import styles from './TimeRangeControl.module.css'

function TimeRangeControl({ start, end, duration, seek, setTimeRange }) {
  const [draft, setDraft] = useState(() => ({ start, end }))
  const [errors, setErrors] = useState({})

  const increase = id => {
    setDraft(prev => {
      const value = add(prev[id], 0.01)
      seek(value)
      return { ...prev, [id]: value }
    })
  }
  
  const decrease = id => {
    setDraft(prev => {
      const value = subtract(prev[id], 0.01)
      seek(value)
      return { ...prev, [id]: value }   
    })
  }
  
  const normalizeEvent = event => {
    const { id, value } = event.target
    const val = value.split(':')[1]
    const field = id === 'draftDuration' ? 'end' : id
    const newValue = id === 'draftDuration'
      ? add(draft.start, val)
      : val.trim()
    return { field, value: newValue }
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
    const individualSchema = createIndividualSchema(duration)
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
    // needs validation path
    setDraft({ start: data.min, end: data.max })
  }

  // Flagged for deletion:
  const formatDecimal = value => {
    if (value === '') {
      return
    }
    // removes trailing 0's from value: 2.00 => 2
    return String(value).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1')
  }
  
  // Protexts subtract from empty strings
  const draftDuration = draft.start === '' || draft.end === '' ? '' : subtract(draft.end, draft.start)
  console.log('draftDuration: ', draftDuration)
 // const formatedDuration = formatDecimal(draftDuration === '' ? '' : draftDuration)
 // console.log('formatedDuration: ', formatedDuration)
  
  return (
    <div className={styles.timeRangeControl}>
      <TimeInput
        id="start"
        label="Start"
        value={`00:${draft.start}`}
        error={errors.start}
        increase={increase}
        decrease={decrease}
        onChange={onChange}
        required={true} 
      />
      <LinkButton duration={draftDuration} />
      <TimeInput
        id="end"
        label="End"
        value={`00:${draft.end}`}
        error={errors.end}
        increase={increase}
        decrease={decrease}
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
