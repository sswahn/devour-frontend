import { useState, useRef } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import TypeToggle from './TypeToggle/TypeToggle'
import TimeRangeControl from '../TimeRangeControl/TimeRangeControl'
import Input from '../../../components/Input/Input'
import TextArea from '../../../components/TextArea/TextArea'
import FormatText from './FormatText/FormatText'
import TextAlign from './TextAlign/TextAlign'
import FontSize from './FontSize/FontSize'
import LineHeight from './LineHeight/LineHeight'
import FontFamily from './FontFamily/FontFamily'
import FontColor from './FontColor/FontColor'
import ColorsToolbar from './ColorsToolbar/ColorsToolbar'
import styles from './TextEditor.module.css'

function TextEditor({ draft, setDraft, duration, setTimeRange }) {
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

  // for the refactor, buttons like bold will pass the id and value:
  // ex. setBold('fontWeight', event.target.value)
  
  const newUpdateStyle = (id, value) => {
    setDraft(prev => ({ ...prev, style: { ...prev.style, [id]: value } }))
  }

  // does selection need to be reset to default somewhere?
  
  const setStyle = update => {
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

  return (
    <section className={styles.textEditor}>
      <TypeToggle />
      <TimeRangeControl start={draft.start} end={draft.end} duration={duration} setTimeRange={setTimeRange} />
      <div style={{ position: 'relative' }}>
        <div className={styles.count}>{draft.text.length}/100</div>
        {/* change to textarea, then possibly to dangerously editable div. also add speech to text button */}
        <TextArea
          ref={inputRef}
          id="text"
          type="text"
          label="Text"
          value={draft.text}
          placeholder="Welcome back to the studio"
          error={errors.text}
          onChange={updateText} 
        />
      </div>
      {/*
      <Input 
        ref={inputRef}
        id="text"
        type="text"
        label={`Text`}
        value={text}
        placeholder="Welcome back to the studio"
        error={errors.text}
        onChange={updateText} 
      /> */}
      {/* mic icon/button for speech to text */}
      <div className={styles.textToolbar}>
        <FormatText style={draft.style} setStyle={setStyle} />
        <TextAlign textAlign={draft.style.textAlign} setTextAlign={setStyle} />
        <FontSize fontSize={draft.style.fontSize} setFontSize={setStyle} />
        <LineHeight lineHeight={draft.style.lineHeight} setLineHeight={setStyle} />
        <FontFamily fontFamily={draft.style.fontFamily} setFontFamily={setStyle} />
        <FontColor color={draft.style.color} setColor={setStyle} />
      </div>
      <ColorsToolbar style={draft.style} setStyle={setStyle} />
      <div>
           {/* 
               animations: [select (presets)]
               position: x: [ ] y: [ ] (use inputs type number with min/max limits)
          */}
      </div>
    </section>
  )
}

export default TextEditor
