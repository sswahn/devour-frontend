import { useState, useRef } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import Input from '../../../components/Input/Input'
import FormatText from './FormatText/FormatText'
import TextAlign from './TextAlign/TextAlign'
import FontSize from './FontSize/FontSize'
import LineHeight from './LineHeight/LineHeight'
import FontFamily from './FontFamily/FontFamily'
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
          <input id="fill" type="color" value={style.color} list="brand-swatches"  colorSpace="display-p3" alpha />
        </div>
        <div>
          <label htmlFor="stroke">Stroke:</label>
          {/* 
              need a select dropdown for choosing stroke,
              then the color with a picker using the following
              WebkitTextStrokeWidth: '2px',
              WebkitTextStrokeColor: strokeColor
          
          <select onChange={e => setStroke(prev => [WebkitTextStrokeWidth]: e.target.value )}>
          
          </select>
          */}
          <input id="stroke" type="color" value={style.WebkitTextStrokeColor} list="brand-swatches" colorSpace="display-p3" alpha />
        </div>
        <div>
          <label htmlFor="background">Background:</label>
          <input id="background" type="color" value={style.backgroundColor} list="brand-swatches" colorSpace="display-p3" alpha />
        </div>
        <div>
          <label htmlFor="highlight">Highlight:</label>
          <input id="highlight" type="color" value={'#fef08a'} list="brand-swatches" colorSpace="display-p3" alpha />
        </div>
        <div>
          {/* 
            need a select dropdown for choosing strikethrough, then what kind of strikethrough, then what color strikethrough 
          */}
          <label htmlFor="strikethrough">Strikethrough:</label>
          <input id="strikethrough" type="color" list="brand-swatches" colorSpace="display-p3" alpha />
        </div>
      </div>
      <div>
           {/* 
               line-height: [select]
               animations: [select (presets)] 
               position: x: [ ] y: [ ]
          */}
      </div>
    </section>
  )
}

export default TextEditor
