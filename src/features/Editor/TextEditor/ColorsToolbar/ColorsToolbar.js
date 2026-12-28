import { useState } from 'react'
import Switch from '../../../../components/Switch/Switch'
import styles from './ColorsToolbar.module.css'

function ColorsToolbar({ style, setStyle }) {
  const [isClicked, setIsClicked] = useState(false)
  
  return (
      <div className={styles.colorsToolbar}>
    
        <div role="group" aria-labelledby="fill-label">
          <span>&nbsp;</span>
          <label id="fill-label" htmlFor="fill-color">Fill:</label>
          <input id="fill-color" type="color" value={style.color} list="brand-swatches"  colorspace="display-p3" alpha="true" />
        </div>
    
        <div role="group" aria-labelledby="stroke-label">
          <Switch id="stroke-toggle" isClicked={isClicked} setIsClicked={setIsClicked} />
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
          <label id="background-label" htmlFor="background-toggle">Background:</label>
          {/* consider a slider instead of select for numbers */}
          <select>
            <option value="" disabled hidden>Padding</option>
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          <input id="background" type="color" value={style.backgroundColor} list="brand-swatches" colorspace="display-p3" alpha="true" />
        </div>
    
        <div role="group" aria-labelledby="strikethrough-label">
          <Switch id="strikethrough-toggle" isClicked={isClicked} setIsClicked={setIsClicked} />
          <label id="strikethrough-label" htmlFor="strikethrough-toggle">Strikethrough:</label>
          <select value="solid">
            <option value="solid">Solid</option>
            <option value="double">Double</option>
            <option value="dotted">Dotted</option>
            <option value="dashed">Dashed</option>
            <option value="wavy">Wavy</option>
          </select>
          <input id="strikethrough" type="color" list="brand-swatches" colorspace="display-p3" alpha="true" />
        </div>
    
        <div role="group" aria-labelledby="highlight-label">
          <Switch id="highlight-toggle" isClicked={isClicked} setIsClicked={setIsClicked} />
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
