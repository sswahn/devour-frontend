import { useState, useEffect } from  'react'
import TimeRangeControlButton from './TimeRangeControlButton/TimeRangeControlButton'
import BoldButton from './BoldButton/BoldButton'
import ItalicButton from './ItalicButton/ItalicButton'
import UnderlineButton from './UnderlineButton/UnderlineButton'
import PositionButton from './PositionButton/PositionButton'
import FontSizeButton from './FontSizeButton/FontSizeButton'
import ColorPickerButton from './ColorPickerButton/ColorPickerButton'
import TextAlignButton from './TextAlignButton/TextAlignButton'
import TextStrokeButton from './TextStrokeButton/TextStrokeButton'
import Dropdown from './Dropdown/Dropdown'
import TimeRangeControl from '../../features/Editor/TimeRangeControl/TimeRangeControl'
import TextStrokeSlider from './TextStrokeSlider/TextStrokeSlider'
import FontSizeSlider from './FontSizeSlider/FontSizeSlider'
import AlignText from './AlignText/AlignText'
import ColorPicker from '../ColorPicker/ColorPicker'
import CartesianPlane from '../CartesianPlane/CartesianPlane'
import styles from './TextToolbar.module.css'

function TextToolbar({ style, setStyle, start, end, onChange, duration }) {
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { color, backgroundColor, WebkitTextStrokeColor, WebkitTextStrokeWidth } = style ?? {}

  // this is a toggle; rename it: toggleDropdown
  const openDropdown = id => {
    setActiveDropdown(prev => prev === id ? null : id)
  }

  const offClickClose = event => {
    // if target is not included in drodown then close
  }

  useEffect(() => {
    document.addEventListener('click', offClickClose)
    return () => {
      document.removeEventListener('click', offClickClose)
    }
  }, [])

  // consider: strikethrough, , bulleted list, numbered list, font family
  // consider: drilldownDropdown consolidate lesser used features such as strikethrough.
  // each list item then opens its respective dropdown (in place), with a back button [<-]
  
  return (
    <div className={styles.textToolbar}>
      <TimeRangeControlButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <BoldButton fontWeight={style.fontWeight} setFontWeight={setStyle} />
      <ItalicButton fontStyle={style.fontStyle} setFontStyle={setStyle} />
      <UnderlineButton textDecoration={style.textDecoration} setTextDecoration={setStyle} />
      <TextStrokeButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <ColorPickerButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <FontSizeButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <TextAlignButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <PositionButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      {activeDropdown !== null && 
        <Dropdown>
          {activeDropdown === 'timeRangeControl' && <TimeRangeControl start={start} end={end} onChange={onChange} duration={duration} />}
          {activeDropdown === 'fontSize' && <FontSizeSlider fontSize={style.fontSize} lineHeight={style.lineHeight} setStyle={setStyle} />}
          {activeDropdown === 'textAlign' && <AlignText textAlign={style.textAlign} setTextAlign={setStyle} />}
          {activeDropdown === 'textStroke' && <TextStrokeSlider WebkitTextStrokeWidth={WebkitTextStrokeWidth} WebkitTextStrokeColor={WebkitTextStrokeColor} setStyle={setStyle} />}
          {activeDropdown === 'colorPicker' && <ColorPicker colors={{ color, backgroundColor, WebkitTextStrokeColor }} setColors={setStyle} />}
          {activeDropdown === 'position' && <CartesianPlane position={{ bottom: style.bottom, left: style.left }} setPosition={setStyle} />}
        </Dropdown>
      }
    </div>
  )
}

export default TextToolbar
