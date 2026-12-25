import { useState } from 'react'
import WEB_FONTS from './constants'

const WEB_FONTS = {
  Generic: [
    { label: 'Sans-Serif (Default)', value: 'sans-serif' },
    { label: 'Serif (Default)', value: 'serif' },
    { label: 'Monospace (Default)', value: 'monospace' },
    { label: 'Cursive (Default)', value: 'cursive' },
    { label: 'Fantasy (Default)', value: 'fantasy' },
    {
      label: 'System UI',
      value: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
  ],
  'Sans-Serif': [
    { label: 'Arial', value: 'Arial, Helvetica, sans-serif' },
    { label: 'Arial Black', value: "'Arial Black', Gadget, sans-serif" },
    { label: 'Calibri', value: "Calibri, Candara, Segoe, 'Segoe UI', Optima, Arial, sans-serif" },
    { label: 'Candara', value: "Candara, Calibri, Segoe, 'Segoe UI', Optima, Arial, sans-serif" },
    { label: 'Century Gothic', value: "'Century Gothic', CenturyGothic, AppleGothic, sans-serif" },
    { label: 'Franklin Gothic Medium', value: "'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif" },
    { label: 'Futura', value: "Futura, 'Trebuchet MS', Arial, sans-serif" },
    { label: 'Geneva', value: 'Geneva, Tahoma, Verdana, sans-serif' },
    { label: 'Gill Sans', value: "'Gill Sans', 'Gill Sans MT', Calibri, sans-serif" },
    { label: 'Helvetica', value: "'Helvetica Neue', Helvetica, Arial, sans-serif" },
    { label: 'Impact', value: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" },
    { label: 'Lucida Grande', value: "'Lucida Grande', 'Lucida Sans Unicode', 'Lucida Sans', Geneva, Verdana, sans-serif" },
    { label: 'Optima', value: "Optima, Segoe, 'Segoe UI', Candara, Calibri, Arial, sans-serif" },
    { label: 'Segoe UI', value: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
    { label: 'Tahoma', value: 'Tahoma, Verdana, Segoe, sans-serif' },
    { label: 'Trebuchet MS', value: "'Trebuchet MS', 'Lucida Grande', 'Lucida Sans Unicode', 'Lucida Sans', Tahoma, sans-serif" },
    { label: 'Verdana', value: 'Verdana, Geneva, Tahoma, sans-serif' },
  ],
  Serif: [
    { label: 'Baskerville', value: "Baskerville, 'Baskerville Old Face', 'Hoefler Text', Garamond, 'Times New Roman', serif" },
    { label: 'Big Caslon', value: "'Big Caslon', 'Book Antiqua', 'Palatino Linotype', Georgia, serif" },
    { label: 'Bodoni MT', value: "'Bodoni MT', Didot, 'Didot LT STD', 'Hoefler Text', Garamond, 'Times New Roman', serif" },
    { label: 'Book Antiqua', value: "'Book Antiqua', Palatino, 'Palatino Linotype', 'Palatino LT STD', Georgia, serif" },
    { label: 'Calisto MT', value: "'Calisto MT', 'Bookman Old Style', Bookman, 'Goudy Old Style', Garamond, 'Hoefler Text', 'Bitstream Charter', Georgia, serif" },
    { label: 'Cambria', value: 'Cambria, Georgia, serif' },
    { label: 'Didot', value: "Didot, 'Didot LT STD', 'Hoefler Text', Garamond, 'Times New Roman', serif" },
    { label: 'Garamond', value: "Garamond, Baskerville, 'Baskerville Old Face', 'Hoefler Text', 'Times New Roman', serif" },
    { label: 'Georgia', value: "Georgia, Times, 'Times New Roman', serif" },
    { label: 'Goudy Old Style', value: "'Goudy Old Style', Garamond, 'Big Caslon', 'Times New Roman', serif" },
    { label: 'Lucida Bright', value: "'Lucida Bright', Georgia, serif" },
    { label: 'Palatino', value: "Palatino, 'Palatino Linotype', 'Palatino LT STD', 'Book Antiqua', Georgia, serif" },
    { label: 'Perpetua', value: "Perpetua, Baskerville, 'Big Caslon', 'Palatino Linotype', Palatino, 'URW Palladio L', 'Nimbus Roman No9 L', serif" },
    { label: 'Rockwell', value: "Rockwell, 'Courier Bold', Courier, Georgia, Times, 'Times New Roman', serif" },
    { label: 'Times New Roman', value: "'Times New Roman', Times, Baskerville, Georgia, serif" },
  ],
  Monospace: [
    { label: 'Andale Mono', value: "'Andale Mono', AndaleMono, monospace" },
    { label: 'Consolas', value: 'Consolas, monaco, monospace' },
    { label: 'Courier New', value: "'Courier New', Courier, 'Lucida Sans Typewriter', 'Lucida Typewriter', monospace" },
    { label: 'Lucida Console', value: "'Lucida Console', 'Lucida Sans Typewriter', monaco, 'Bitstream Vera Sans Mono', monospace" },
    { label: 'Monaco', value: "Monaco, Consolas, 'Lucida Console', monospace" },
  ],
  'Cursive & Fantasy': [
    { label: 'Brush Script MT', value: "'Brush Script MT', cursive" },
    { label: 'Comic Sans MS', value: "'Comic Sans MS', 'Comic Sans', cursive" },
    { label: 'Copperplate', value: "Copperplate, 'Copperplate Gothic Light', fantasy" },
    { label: 'Papyrus', value: 'Papyrus, fantasy' },
  ],
}

function FontSelector({ fontFamily, setFontFamily }) {

  const onChange = event => {
    setFontFamily(prev => ({ ...prev, fontFamily: event.target.value }))
  }
  
  return (
    <select className={styles.fontFamily} value={value} onChange={onChange} style={{ fontFamily }} aria-label="Font family">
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
  )
}

export default FontFamily
