import { useState, useRef, useEffect } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import TimeRangeControl from '../TimeRangeControl/TimeRangeControl'
import TextToolbar from '../../../components/TextToolbar/TextToolbar'
import Input from '../../../components/Input/Input'
import styles from './TextEditor.module.css'

function TextEditor({ videoRef, draft, setDraft }) {
  const [errors, setErrors] = useState({})
  const inputRef = useRef(null)
  
  const updateText = text => {
    setDraft(prev => ({ 
      ...prev,
      text,
      segments: updateSegmentsForTextChange(
        prev.text,
        text,
        prev.segments
      )
    }))
  }

  const updateDraft = ({ target: { id, value } }) => {
    if (id === 'text') {
      return updateText(value)
    }
    setDraft(prev => ({ ...prev, [id]: Math.round(value * 100) / 100 })) // this will only ever be start or end
  }

  // does selection need to be reset to default somewhere?
  const updateStyle = update => {
    const { selectionStart, selectionEnd } = inputRef.current
    let selection = null
    if (selectionStart !== selectionEnd) {
      selection = {
        start: selectionStart,
        end: selectionEnd
      }
    }
    setDraft(prev => {
      if (!selection) {
        return {
          ...prev,
          style: update(prev.style)
        }
      }
      const segments = updateSegments(
        prev.text,
        prev.segments,
        selection,
        update
      )
      return {
        ...prev,
        segments
      }
    })
  }

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <section className={styles.textEditor}>
      <TimeRangeControl />
      <Input 
        ref={inputRef}
        id="text"
        type="text"
        label={`Text`}
        value={draft.text}
        placeholder="Welcome back to the studio"
        error={errors.text}
        onChange={updateDraft} />
      <TextToolbar 
        style={draft.style} 
        setStyle={updateStyle} 
        start={draft.start} 
        end={draft.end} 
        onChange={updateDraft} 
        duration={videoRef.current?.duration} />
    </section>
  )
}

export default TextEditor
