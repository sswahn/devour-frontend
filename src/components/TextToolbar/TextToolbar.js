import { useState, useEffect, Fragment } from  'react'
import CaptionTimeButton from './CaptionTimeButton/CaptionTimeButton'
import BoldButton from './BoldButton/BoldButton'
import ItalicButton from './ItalicButton/ItalicButton'
import UnderlineButton from './UnderlineButton/UnderlineButton'
import FontColorButton from './FontColorButton/FontColorButton'
import PositionButton from './PositionButton/PositionButton'
import FontSizeButton from './FontSizeButton/FontSizeButton'
import BackgroundColorButton from './BackgroundColorButton/BackgroundColorButton'
import ColorPickerButton from './ColorPickerButton/ColorPickerButton'
import TextAlignButton from './TextAlignButton/TextAlignButton'
import TextStrokeButton from './TextStrokeButton/TextStrokeButton'
import Dropdown from './Dropdown/Dropdown'
import CaptionTime from './CaptionTime/CaptionTime'
import FontSizeSlider from './FontSizeSlider/FontSizeSlider'
import AlignText from './AlignText/AlignText'
import ColorPicker from '../ColorPicker/ColorPicker'
import CartesianPlane from '../CartesianPlane/CartesianPlane'
import styles from './TextToolbar.module.css'

function TextToolbar({ style, setStyle, start, end, onChange, errors }) {
  const [activeDropdown, setActiveDropdown] = useState(null)
  const { color, backgroundColor, WebkitTextStrokeColor } = style
  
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

  // still need line spacing; consider: stroke, strikethrough, , bulleted list, numbered list, font family
  // consolidate text related ui into one dropdown list
  // each list item then opens its respective dropdown (in place), with a back button [<-]
  
  return (
    <div className={styles.textToolbar}>
      <CaptionTimeButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
    
      <BoldButton fontWeight={style.fontWeight} setFontWeight={setStyle} />
      <ItalicButton fontStyle={style.fontStyle} setFontStyle={setStyle} />
      <UnderlineButton textDecoration={style.textDecoration} setTextDecoration={setStyle} />

      <TextStrokeButton activeDropdown={activeDropdown} openDropdown={openDropdown}  />

      {/* Flgged for deletion
        <FontColorButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
        <BackgroundColorButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      */}
      <ColorPickerButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <FontSizeButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <TextAlignButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <PositionButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      {activeDropdown !== null && 
        <Dropdown>
          {activeDropdown === 'captionTime' && <CaptionTime start={start} end={end} onChange={onChange} errors={errors} />}
          {activeDropdown === 'fontSize' && <FontSizeSlider fontSize={style.fontSize} lineHeight={style.lineHeight} setStyle={setStyle} />}
          {activeDropdown === 'textAlign' && <AlignText textAlign={style.textAlign} setTextAlign={setStyle} />}
          {/*activeDropdown === 'color' && <ColorPicker color={style.color} onChange={val => setStyle(prev => ({ ...prev, color: val }))} description={'Font Color'} />*/}
          {activeDropdown === 'colorPicker' && <ColorPicker colors={{ color, backgroundColor, WebkitTextStrokeColor }} onChange={setStyle} />}
          {activeDropdown === 'position' && <CartesianPlane position={{ top: style.top, left: style.left }} setPosition={setStyle} />}
        </Dropdown>
      }
    </div>
  )
}

export default TextToolbar
