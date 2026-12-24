import { useState, useEffect } from  'react'
import BoldButton from './BoldButton/BoldButton'
import ItalicButton from './ItalicButton/ItalicButton'
import UnderlineButton from './UnderlineButton/UnderlineButton'
import PositionButton from './PositionButton/PositionButton'
import FontSizeButton from './FontSizeButton/FontSizeButton'
import ColorPickerButton from './ColorPickerButton/ColorPickerButton'
import TextStrokeButton from './TextStrokeButton/TextStrokeButton'
import Dropdown from './Dropdown/Dropdown'
import TextStrokeSlider from './TextStrokeSlider/TextStrokeSlider'
import FontColor from './FontColor/FontColor'
import FontSize from './FontSize/FontSize'
import FontSizeSlider from './FontSizeSlider/FontSizeSlider'
import TextAlign from './TextAlign/TextAlign'
import ColorPicker from '../ColorPicker/ColorPicker'
import CartesianPlane from '../CartesianPlane/CartesianPlane'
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

  // consider: strikethrough, , bulleted list, numbered list, font family
  // consider: drilldownDropdown consolidate lesser used features such as strikethrough.
  // each list item then opens its respective dropdown (in place), with a back button [<-]
  
  return (
    <div className={styles.textToolbar}>
      <div className={styles.formatting}>
        <BoldButton fontWeight={style.fontWeight} setFontWeight={setStyle} />
        <ItalicButton fontStyle={style.fontStyle} setFontStyle={setStyle} />
        <UnderlineButton textDecoration={style.textDecoration} setTextDecoration={setStyle} />
      </div>
      <TextAlign textAlign={style.textAlign} setTextAlign={setStyle} />
  <FontColor color={style.color} openDropdown={openDropdown} />
      <FontSize fontSize={style.fontSize} setFontSize={setStyle} />
      
  
      <TextStrokeButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <ColorPickerButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <FontSizeButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      <PositionButton activeDropdown={activeDropdown} openDropdown={openDropdown} />
      {activeDropdown !== null && 
        <Dropdown>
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
