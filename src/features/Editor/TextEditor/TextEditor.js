import { useState, useRef, useEffect } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import TextToolbar from '../../../components/TextToolbar/TextToolbar'
import Input from '../../../components/Input/Input'
import styles from './CaptionsMenu.module.css'

function TextEditor({ videoRef, data, setData }) {
  const [errors, setErrors] = useState({})
  const inputRef = useRef(null)

  const updateText = text => {
    setData(prev => ({ 
      ...prev,
      text,
      segments: updateSegmentsForTextChange(
        prev.text,
        text,
        prev.segments
      )
    }))
  }

  const updateData = ({ target: { id, value } }) => {
    if (id === 'text') {
      return updateText(value)
    }
    setData(prev => ({ ...prev, [id]: Math.round(value * 100) / 100 })) // this will only ever be start or end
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
    setData(prev => {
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
        label="Add a caption"
        value={data.text}
        error={errors.text}
        onChange={updateData} />
      <TextToolbar 
        style={data.style} 
        setStyle={updateStyle} 
        start={data.start} 
        end={data.end} 
        onChange={updateData} 
        duration={videoRef.current?.duration} />
    </section>
  )
}

export default TextEditor
