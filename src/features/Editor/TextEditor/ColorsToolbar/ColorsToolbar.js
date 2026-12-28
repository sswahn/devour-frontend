import { useState } from 'react'
import Checkbox from '../../../../components/Checkbox/Checkbox'
import styles from './ColorsToolbar.module.css'

function ColorsToolbar({ style, setStyle }) {
  const [isChecked, setIsChecked] = useState(false)
  
  return (
      <div className={styles.colorsToolbar}>
        <div>
          <label htmlFor="fill">Fill:</label>
          <input id="fill" type="color" value={style.color} list="brand-swatches"  colorspace="display-p3" alpha />
        </div>
        <div>
          {/* break these out into their own components... checkbox, select for size, color input */}
          <Checkbox checked={isChecked} onChange={setIsStrokeChecked} />
          <label htmlFor="stroke">Stroke:</label>
          <input id="stroke" type="color" value={style.WebkitTextStrokeColor} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* checkbox, select for padding/spacing, color input */}
          <label htmlFor="background">Background:</label>
          <input id="background" type="color" value={style.backgroundColor} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* checkbox, select for strikethrough (wavy etc), color input */}
          <label htmlFor="strikethrough">Strikethrough:</label>
          <input id="strikethrough" type="color" list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* checkbox, color input */}
          <label htmlFor="highlight">Highlight:</label>
          <input id="highlight" type="color" value={'#fef08a'} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
        <div>
          {/* text dropshadow, checkbox, options: width, opacity or whatever. */}    
        </div>
      </div>
  )
}

export default ColorsToolbar
