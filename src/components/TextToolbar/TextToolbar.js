import { useState, useEffect } from  'react'
import PositionButton from './PositionButton/PositionButton'
import ColorPickerButton from './ColorPickerButton/ColorPickerButton'
import TextStrokeButton from './TextStrokeButton/TextStrokeButton'
import Dropdown from './Dropdown/Dropdown'
import TextStrokeSlider from './TextStrokeSlider/TextStrokeSlider'

import BoldButton from './BoldButton/BoldButton'
import ItalicButton from './ItalicButton/ItalicButton'
import UnderlineButton from './UnderlineButton/UnderlineButton'
import StrikeThroughButton from './StrikeThroughButton/StrikeThroughButton'

import FontFamily from './FontFamily/FontFamily'
import FontColor from './FontColor/FontColor'
import FontSize from './FontSize/FontSize'
import TextAlign from './TextAlign/TextAlign'
import LineHeight from './LineHeight/LineHeight'
import ColorPicker from '../ColorPicker/ColorPicker'
import styles from './TextToolbar.module.css'

function TextToolbar({ style, setStyle }) {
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

  // consider: font family, bulleted list, numbered list, etc. more full blown text editor features; more details (line-through colors positioning)
  
  return (
    <div className={styles.textToolbar}>
      <div className={styles.formatting}>
        <BoldButton fontWeight={style.fontWeight} setFontWeight={setStyle} />
        <ItalicButton fontStyle={style.fontStyle} setFontStyle={setStyle} />
        <UnderlineButton textDecoration={style.textDecoration} setTextDecoration={setStyle} />
        <StrikeThroughButton textDecoration={style.textDecoration} setTextDecoration={setStyle} />
      </div>
  
      <TextAlign textAlign={style.textAlign} setTextAlign={setStyle} />
      <FontSize fontSize={style.fontSize} setFontSize={setStyle} />
      <LineHeight lineHeight={style.lineHeight} setLineHeight={setStyle} />
      <FontColor color={style.color} openDropdown={openDropdown} />
      <FontFamily fontFamily={style.fontFamily} setFontFamily={setStyle} />
     
  
      <TextStrokeButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <ColorPickerButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <PositionButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      {activeDropdown !== null && 
        <Dropdown>
          {activeDropdown === 'textStroke' && <TextStrokeSlider WebkitTextStrokeWidth={WebkitTextStrokeWidth} WebkitTextStrokeColor={WebkitTextStrokeColor} setStyle={setStyle} />}
          {activeDropdown === 'colorPicker' && <ColorPicker colors={{ color, backgroundColor, WebkitTextStrokeColor }} setColors={setStyle} />}
        </Dropdown>
      }
    </div>
  )
}

export default TextToolbar
