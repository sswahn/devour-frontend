import BoldButton from '../BoldButton/BoldButton'
import ItalicButton from '../ItalicButton/ItalicButton'
import UnderlineButton from '../UnderlineButton/UnderlineButton'
import styles from './FormattingToolbar.module.css'

function FormattingToolbar({ style, setStyle }) {
  return (
    <div className={styles.formattingToolbar}>
      <BoldButton fontWeight={style.fontWeight} setFontWeight={setStyle} />
      <ItalicButton fontStyle={style.fontStyle} setFontStyle={setStyle} />
      <UnderlineButton textDecoration={style.textDecoration} setTextDecoration={setStyle} />
    </div>
  )
}

export default FormattingToolbar
