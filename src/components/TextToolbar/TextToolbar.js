
// move bold/italic/underline to a FormatText component and import here.
import BoldButton from './BoldButton/BoldButton'
import ItalicButton from './ItalicButton/ItalicButton'
import UnderlineButton from './UnderlineButton/UnderlineButton'

import TextAlign from './TextAlign/TextAlign'
import FontSize from './FontSize/FontSize'
import LineHeight from './LineHeight/LineHeight'
import FontFamily from './FontFamily/FontFamily'
import styles from './TextToolbar.module.css'

function TextToolbar({ style, setStyle }) {

  // consider: bulleted list, numbered list, etc. more full blown text editor features; more details (line-through colors positioning)
  
  return (
    <div className={styles.textToolbar}>
      <div className={styles.formatting}>
        <BoldButton fontWeight={style.fontWeight} setFontWeight={setStyle} />
        <ItalicButton fontStyle={style.fontStyle} setFontStyle={setStyle} />
        <UnderlineButton textDecoration={style.textDecoration} setTextDecoration={setStyle} />
      </div>
  
      <TextAlign textAlign={style.textAlign} setTextAlign={setStyle} />
      <FontSize fontSize={style.fontSize} setFontSize={setStyle} />
      <LineHeight lineHeight={styles.lineHeight} setLineHeight={setStyle} />
      <FontFamily fontFamily={style.fontFamily} setFontFamily={setStyle} />
  
      {/* moving fill, stroke, and background color related options to their own component
        activeDropdown === 'textStroke' && <TextStrokeSlider WebkitTextStrokeWidth={WebkitTextStrokeWidth} WebkitTextStrokeColor={WebkitTextStrokeColor} setStyle={setStyle} />
        activeDropdown === 'colorPicker' && <ColorPicker colors={{ color, backgroundColor, WebkitTextStrokeColor }} setColors={setStyle} />
      */}
    
    </div>
  )
}

export default TextToolbar
