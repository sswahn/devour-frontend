import { useState, useRef, useEffect } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import TextToolbar from '../../../components/TextToolbar/TextToolbar'
import Input from '../../../components/Input/Input'
import styles from './TextEditor.module.css'

function TextEditor({ videoRef, draft, setDraft }) {
  const [errors, setErrors] = useState({})
  const inputRef = useRef(null)
  
  const updateText = ({ target: { id, value } }) => {
    setDraft(prev => ({ 
      ...prev,
      text: value,
      segments: updateSegmentsForTextChange(
        prev.text,
        value,
        prev.segments
      )
    }))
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
      <Input 
        ref={inputRef}
        id="text"
        type="text"
        label={`Text`}
        value={draft.text}
        placeholder="Welcome back to the studio"
        error={errors.text}
        onChange={updateText} />
      <TextToolbar style={draft.style} setStyle={updateStyle} />
    </section>
  )
}

export default TextEditor
