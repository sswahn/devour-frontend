import { useState, useRef, useEffect, Fragment } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import { renderCaption } from '../../../utilities/renderCaption'
import { add } from '../../../utilities/math'
import { DEFAULT_TEXT_STYLE } from '../../../constants/defaultTextStyle'
import useCaptions from '../../../hooks/useCaptions'
import * as config from '../../../config'
import * as validator from '../../../utilities/validators'
import { errorHandler } from '../../../utilities/errorHandler'
import storage from '../../../utilities/storage'
import TextToolbar from '../../../components/TextToolbar/TextToolbar'
import Input from '../../../components/Input/Input'
import styles from './CaptionsMenu.module.css'

// function Menu({ videoRef, closeMenu }) {
function CaptionsMenu({ videoRef, closeCaptionsMenu }) {
  const { captions, createCaption } = useCaptions()
  
  const [errors, setErrors] = useState({})
  const captionsRef = useRef(null)
  const inputRef = useRef(null)

  const updateActiveCaptionText = text => {
    setActiveCaption(prev => ({
      ...prev,
      text,
      segments: updateSegmentsForTextChange(
        prev.text,
        text,
        prev.segments
      )
    }))
  }

  // selection needs to be reset to default somewhere.
  //

  const updateActiveCaption = ({ target: { id, value } }) => {
    if (id === 'text') {
      return updateActiveCaptionText(value)
    }
    setActiveCaption(prev => ({ ...prev, [id]: Math.round(value * 100) / 100 })) // this will only ever be start or end
  }

  const updateActiveCaptionStyle = update => {
    const { selectionStart, selectionEnd } = inputRef.current
    let selection = null
    if (selectionStart !== selectionEnd) {
      selection = {
        start: selectionStart,
        end: selectionEnd
      }
    }
    setActiveCaption(prev => {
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

  // maximum of 42 characters per line, 2 lines max
  // and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <section ref={captionsRef} className={styles.captionsMenu}>
      <Input 
        ref={inputRef}
        id="text"
        type="text"
        label="Add a caption"
        value={activeCaption.text}
        error={errors.text}
        onChange={updateActiveCaption} />
      {/* 
          Toolbar should be refactored - the Dropdown component is suspect. 
          Drilling all those props through to CaptionTime is questionable.
          Also CaptionsMenu should just be Menu or TextMenu, because Cards also uses it.
      */}
      <TextToolbar 
        style={activeCaption.style} 
        setStyle={updateActiveCaptionStyle} 
        start={activeCaption.start} 
        end={activeCaption.end} 
        onChange={updateActiveCaption} 
        duration={videoRef.current?.duration} />
    </section>
  )
}

export default CaptionsMenu
