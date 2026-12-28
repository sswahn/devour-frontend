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
          <Checkbox checked={isChecked} onChange={setIsChecked} />
          <label htmlFor="stroke">Stroke:</label>
          {/* use select insteas of type number for stroke width */}
          <input type="number" inputMode="numeric" value="1" step="1" min="1" max="100" />
          <input id="stroke" type="color" value={style.WebkitTextStrokeColor} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
    
        <div>
          <Checkbox checked={isChecked} onChange={setIsChecked} />
          <label htmlFor="background">Background:</label>
          {/* use select for padding/spacing */}
          <input type="number" inputMode="numeric" value="1" step="1" min="1" max="100" />
          <input id="background" type="color" value={style.backgroundColor} list="brand-swatches" colorspace="display-p3" alpha />
        </div>
    
        <div>
          <Checkbox checked={isChecked} onChange={setIsChecked} />
          <label htmlFor="strikethrough">Strikethrough:</label>
          {/* select for strikethrough (wavy etc), color input */}
           <select value="solid">
             <option value="solid">Solid (default single line)</option>
             <option value="double">Double (two parallel lines)</option>
             <option value="dotted">Dotted (series of dots)</option>
             <option value="dashed">Dashed (series of short dashes)</option>
             <option value="wavy">Wavy (sinusoidal wave)</option>
            </select>
          <input id="strikethrough" type="color" list="brand-swatches" colorspace="display-p3" alpha />
        </div>
    
        <div>
          <Checkbox checked={isChecked} onChange={setIsChecked} />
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
