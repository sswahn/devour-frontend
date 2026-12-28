import { useState, useRef } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import Input from '../../../components/Input/Input'
import FormatText from './FormatText/FormatText'
import TextAlign from './TextAlign/TextAlign'
import FontSize from './FontSize/FontSize'
import LineHeight from './LineHeight/LineHeight'
import FontFamily from './FontFamily/FontFamily'
import Checkbox from '../../../components/Checkbox/Checkbox'
import styles from './TextEditor.module.css'

function TextEditor({ text, style, setDraft }) {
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
      <div className={styles.count}>{text.length}/100</div>
      {/* change to textarea, then possibly to dangerously editable div. also add speech to text button */}
      <Input 
        ref={inputRef}
        id="text"
        type="text"
        label={`Text`}
        value={text}
        placeholder="Welcome back to the studio"
        error={errors.text}
        onChange={updateText} 
      />
      {/* mic icon/button for speech to text */}
      <div className={styles.textToolbar}>
        <FormatText style={style} setStyle={setStyle} />
        <TextAlign textAlign={style.textAlign} setTextAlign={setStyle} />
        <FontSize fontSize={style.fontSize} setFontSize={setStyle} />
        <LineHeight lineHeight={styles.lineHeight} setLineHeight={setStyle} />
        <FontFamily fontFamily={style.fontFamily} setFontFamily={setStyle} />
      </div>
      <div className={styles.colors}>
        <div>
          <label htmlFor="fill">Fill:</label>
          <input id="fill" type="color" value={style.color} list="brand-swatches"  colorspace="display-p3" alpha />
        </div>
        <div>
          {/* checkbox, select for size, color input */}
          <Checkbox checked={isStrokeChecked} onChange={setIsStrokeChecked} />
          <label htmlFor="stroke">Stroke:</label>
          <input id="stroke" type="color" value={style.WebkitTextStrokeColor} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* checkbox, select for padding/spacing, color input */}
          <label htmlFor="background">Background:</label>
          <input id="background" type="color" value={style.backgroundColor} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* checkbox, select for strikethrough (wavy etc), color input */}
          <label htmlFor="strikethrough">Strikethrough:</label>
          <input id="strikethrough" type="color" list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* checkbox, color input */}
          <label htmlFor="highlight">Highlight:</label>
          <input id="highlight" type="color" value={'#fef08a'} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* text dropshadow, checkbox, options: width, opacity or whatever. */}    
        </div>
      </div>
            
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
