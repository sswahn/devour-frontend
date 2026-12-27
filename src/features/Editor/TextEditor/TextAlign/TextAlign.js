import TextAlignLeftButton from '../TextAlignLeftButton/TextAlignLeftButton'
import TextAlignCenterButton from '../TextAlignCenterButton/TextAlignCenterButton'
import TextAlignRightButton from '../TextAlignRightButton/TextAlignRightButton'
import styles from './TextAlign.module.css'

function TextAlign({ textAlign, setTextAlign }) {
  return (
    <div className={styles.textAlign}>
      <TextAlignLeftButton textAlign={textAlign} setTextAlign={setTextAlign} />
      <TextAlignCenterButton textAlign={textAlign} setTextAlign={setTextAlign} />
      <TextAlignRightButton textAlign={textAlign} setTextAlign={setTextAlign} />
    </div>
  )
}

export default TextAlign
