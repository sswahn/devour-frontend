import { useState } from 'react'
import Checkbox from '../../../../components/Checkbox/Checkbox'
import styles from './ColorsToolbar.module.css'

function ColorsToolbar({ style, setStyle }) {
  const [isChecked, setIsChecked] = useState(false)
  
  return (
      <div className={styles.colorsToolbar}>
    
        <div role="group" aria-labelledby="fill-label">
          <span>&nbsp;</span>
          <label id="fill-label" htmlFor="fill-color">Fill:</label>
          <input id="fill-color" type="color" value={style.color} list="brand-swatches"  colorspace="display-p3" alpha="true" />
        </div>
    
        <div role="group" aria-labelledby="stroke-label">
          <Checkbox id="stroke-toggle" checked={isChecked} onChange={setIsChecked} />
          <label id="stroke-label" htmlFor="stroke-toggle">Stroke:</label>
          <select value="1">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          <input id="stroke" type="color" value={style.WebkitTextStrokeColor} list="brand-swatches" colorspace="display-p3" alpha="true" />
        </div>
    
        <div role="group" aria-labelledby="background-label">
          <Checkbox id="background-toggle" checked={isChecked} onChange={setIsChecked} />
          <label id="background-label" htmlFor="background-toggle">Background:</label>
          <select value="1">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          <input id="background" type="color" value={style.backgroundColor} list="brand-swatches" colorspace="display-p3" alpha="true" />
        </div>
    
        <div role="group" aria-labelledby="strikethrough-label">
          <Checkbox id="strikethrough-toggle" checked={isChecked} onChange={setIsChecked} />
          <label id="strikethrough-label" htmlFor="strikethrough-toggle">Strikethrough:</label>
          <select value="solid">
            <option value="solid">Solid (default single line)</option>
            <option value="double">Double (two parallel lines)</option>
            <option value="dotted">Dotted (series of dots)</option>
            <option value="dashed">Dashed (series of short dashes)</option>
            <option value="wavy">Wavy (sinusoidal wave)</option>
          </select>
          <input id="strikethrough" type="color" list="brand-swatches" colorspace="display-p3" alpha="true" />
        </div>
    
        <div role="group" aria-labelledby="highlight-label">
          <Checkbox id="highlight-toggle" checked={isChecked} onChange={setIsChecked} />
          <label id="highlight-label" htmlFor="highlight-toggle">Highlight:</label>
          <input id="highlight" type="color" value={'#fef08a'} list="brand-swatches" colorspace="display-p3" alpha="true" />
        </div>
    
        <div>
          {/* text dropshadow, checkbox, options: width, opacity or whatever. */}    
        </div>
      </div>
  )
}

export default ColorsToolbar
