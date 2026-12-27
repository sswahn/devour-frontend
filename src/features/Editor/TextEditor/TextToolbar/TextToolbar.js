import FormatText from '../FormatText/FormatText'
import TextAlign from '../TextAlign/TextAlign'
import FontSize from '../FontSize/FontSize'
import LineHeight from '../LineHeight/LineHeight'
import FontFamily from '../FontFamily/FontFamily'
import styles from './TextToolbar.module.css'

// consider more options: bulleted list, numbered list, etc. more full blown text editor features; more details (line-through colors positioning)

function TextToolbar({ style, setStyle }) {
  return (
    <div className={styles.textToolbar}>
      <FormatText style={style} setStyle={setStyle} />
      <TextAlign textAlign={style.textAlign} setTextAlign={setStyle} />
      <FontSize fontSize={style.fontSize} setFontSize={setStyle} />
      <LineHeight lineHeight={styles.lineHeight} setLineHeight={setStyle} />
      <FontFamily fontFamily={style.fontFamily} setFontFamily={setStyle} />
    </div>
  )
}

export default TextToolbar
