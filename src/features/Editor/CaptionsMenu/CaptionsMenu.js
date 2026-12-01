import { useState, useRef, useEffect, Fragment } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import { renderCaption } from '../../../utilities/renderCaption'
import { DEFAULT_TEXT_STYLE } from '../../../constants/defaultTextStyle'
import useCaptions from '../../../hooks/useCaptions'
import * as config from '../../../config'
import { errorHandler } from '../../../utilities/errorHandler'
import storage from '../../../utilities/storage'
import validate from '../../../utilities/validate'
import CaptionTimeButton from './CaptionTimeButton/CaptionTimeButton'
import CaptionTime from './CaptionTime/CaptionTime'
import TextToolbar from '../../../components/TextToolbar/TextToolbar'
import Input from '../../../components/Input/Input'
import PenToSquareIcon from '../../../components/Icons/PenToSquareIcon/PenToSquareIcon'
import TrashCanIcon from '../../../components/Icons/TrashCanIcon/TrashCanIcon'
import styles from './CaptionsMenu.module.css'

  // consider keypress (enter/esxapq) and focus controls.
  // if designed for mobile it may not need

// function Menu({ videoRef, closeMenu }) {
function CaptionsMenu({ videoRef, closeCaptionsMenu }) {
  const { captions, createCaption } = useCaptions()
  const [activeCaption, setActiveCaption] = useState(() => {
    const { currentTime, duration } = videoRef.current
    return {
      id: crypto.randomUUID(),
      text: '',
      start: currentTime, 
      end: Math.min(currentTime + 3, duration),
      style: DEFAULT_TEXT_STYLE,
      segments: []
    }
  })
  const [captionTimeIsOpen, setCaptionTimeIsOpen] = useState(false) 
  const [errors, setErrors] = useState(null)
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
    setActiveCaption(prev => ({ ...prev, [id]: value }))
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

      console.log({
        text: prev.text,
        selection,
        segments: segments.map(segment => ({
          ...segment,
          text: prev.text.slice(segment.start, segment.end)
        }))
      })
      
      return {
        ...prev,
        segments
      }
    })
  }

  // move this to validator (under start and/or end):
  const validateCaption = caption => {
    // check min/max for each,
    // check min distance between start and end to prevent flicker

    // maximum of 42 characters per line, 2 lines max
    // and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.

    
    // It might be good to use Input onChange to validate start/end times for instant feedback to user.
    if (caption.start < 0) {
      throw new Error('Caption start time must be a non-negative number.')
    }
    if (caption.start >= caption.end) {
      throw new Error('Caption start time must be before caption end time.')
    }
    if (caption.end > videoRef.current.duration) {
      throw new Error('Caption end time exceeds the video duration.')
    }
    const hasOverlap = captions.some(existing => {
      if (existing.id === caption.id) {
        return false
      }
      return caption.start < existing.end && caption.end > existing.start
    })
    if (hasOverlap) {
      throw new Error('Caption overlaps with an existing caption.')
    }
    return caption
  }
  
  const saveCaption = () => {
    if (!activeCaption.text.trim()) {
      return
    }
    try {
      validateCaption(activeCaption)
      // validation needs rework: start/end are Numbers
      const text = validate.caption.text(activeCaption.text.trim())
      const data = {
        id: activeCaption.id,
        text: text,
        start: Number(activeCaption.start.toFixed(2)), // validate.caption.start(activeCaption.start),
        end: Number(activeCaption.end.toFixed(2)), // validate.caption.end(activeCaption.end.trim()),
        style: activeCaption.style,
        segments: normalizeSegments(text, activeCaption.segments)
      }
      createCaption(data)
      setActiveCaption({ // doesnt work perhaps because the persitence doesnt fire before unmounting
        id: crypto.randomUUID(),
        text: '',
        start: '',
        end: '',
        style: DEFAULT_TEXT_STYLE,
        segments: []
      })
    } catch (error) {
      if (error?.field === 'start' || error?.field === 'end') {
        setCaptionTimeIsOpen(true) // open dropdown to display inputs
      }
      errorHandler(error, setErrors)
    }
  }

  const offClickToClose = event => {
    if (captionsRef.current && !captionsRef.current.contains(event.target)) {
      saveCaption()
      closeCaptionsMenu()
    }
  }

  useEffect(() => {
    document.addEventListener('click', offClickToClose)
    return () => {
      document.removeEventListener('click', offClickToClose)
    }
  }, [offClickToClose])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <Fragment>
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
          errors={errors} />
      </section>
      {/* 
        If you pass data/saveData from the parent, then this can be displayed outside this component (which feels correct): 
        Also, Cards will use this, so another reason to move ficCaption out.
        Then you could display captions and cards in the same component, so they dont even have to validate,
        It just plays them consecutively across the same timeline.
      */}
      {activeCaption?.text && 
        <figcaption className={styles.liveCaptions} style={activeCaption.style}>
          {renderCaption(activeCaption)}
        </figcaption>
      }
    </Fragment>
  )
}

export default CaptionsMenu
