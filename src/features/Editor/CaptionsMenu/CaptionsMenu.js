import { useState, useRef, useEffect, Fragment } from 'react'
import { normalizeSegments, updateSegments, updateSegmentsForTextChange } from '../../../utilities/captionSegments'
import { renderCaption } from '../../../utilities/renderCaption'
import { add, min } from '../../../utilities/math'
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
  const [activeCaption, setActiveCaption] = useState(() => {
    // in production this will always be available. check flagged for removal:
    const video = videoRef.current
    if (!video || !Number.isFinite(video.duration)) {
      return {}
    }
    // check that end doesnt overlap the start time of a possible following caption
    // search for next caption after current time make sure its greater than currentTime + 3

    const currentTime = Math.min(Math.round(video.currentTime * 100) / 100, video.duration)
    const duration = Math.floor(video.duration * 100) / 100
    return {
      id: crypto.randomUUID(),
      text: '',
      start: currentTime, 
      end: min(add(currentTime, 3), duration),
      style: DEFAULT_TEXT_STYLE,
      segments: []
    }
  })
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

  const validateCaption = caption => {
    // this is required for user altered input times:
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

  // data and save or setData will be passed as props going forward:
  const saveCaption = () => {
    if (!activeCaption.text.trim()) {
      return
    }
    try {
      validateCaption(activeCaption) // validation needs rework to onchange
      const id = activeCaption.id
      const text = validator.editor.captionText(activeCaption.text.trim())
      const start = validator.editor.start(activeCaption.start)
      const end = validator.editor.end(activeCaption.end)
      const style = activeCaption.style
      const segments = normalizeSegments(text, activeCaption.segments)
      /* All data will be moved to the parent so opening and closing menu wont lose existing data
         then, createCaption can exist affectivly inside the clicktoclose functionality in Editor.
      */
      createCaption({ id, text, start, end, style, segments })
      setActiveCaption({
        id: crypto.randomUUID(),
        text: '',
        start: '',
        end: '',
        style: DEFAULT_TEXT_STYLE,
        segments: []
      })
    } catch (error) {
      errorHandler(error, setErrors)
    }
  }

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
          duration={videoRef.current?.duration} />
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
