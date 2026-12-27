import { useState } from 'react'
import { WEB_FONTS } from './constants'
import AngleDownIcon from '../../../../components/icons/AngleDownIcon/AngleDownIcon'
import styles from './FontFamily.module.css'

function FontFamily({ fontFamily, setFontFamily }) {

  const onChange = event => {
    setFontFamily(prev => ({ ...prev, fontFamily: event.target.value }))
  }
  
  return (
    <div className={styles.fontFamily}>
      <select value={fontFamily} onChange={onChange} style={{ fontFamily }} aria-label="Font family">
        {Object.entries(WEB_FONTS).map(([category, fonts]) => (
          <optgroup key={category} label={category}>
            {fonts.map(font => (
              <option key={font.label} value={font.value} style={{ fontFamily: font.value }}>
                {font.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <div>
        <AngleDownIcon size={12} />
      </div>
    </div>
  )
}

export default FontFamily
