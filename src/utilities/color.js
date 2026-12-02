export const FALLBACK_COLOR = '#663399'
export const DEFAULT_COLOR = '#FFFFFF'

export function hsvToRgb(h, s, v) {
  s /= 100
  v /= 100

  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c

  let r = 0
  let g = 0
  let b = 0

  if (h < 60) {
    r = c
    g = x
  } else if (h < 120) {
    r = x
    g = c
  } else if (h < 180) {
    g = c
    b = x
  } else if (h < 240) {
    g = x
    b = c
  } else if (h < 300) {
    r = x
    b = c
  } else {
    r = c
    b = x
  }

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  }
}

export function rgbToHex({ r, g, b, a = 1 }) {
  const toHex = value => Math.round(value).toString(16).padStart(2, '0')

  const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`

  if (a >= 1) {
    return hex.toUpperCase()
  }

  return `${hex}${toHex(a * 255)}`.toUpperCase()
}

export function hexToRgb(hex) {
  const clean = hex.replace(/^#/, '')

  if (!/^[0-9A-Fa-f]{6}([0-9A-Fa-f]{2})?$/.test(clean)) {
    return null
  }

  const hasAlpha = clean.length === 8

  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16),
    a: hasAlpha
      ? parseInt(clean.substring(6, 8), 16) / 255
      : 1,
  }
}

export function rgbToHsv({ r, g, b }) {
  r /= 255
  g /= 255
  b /= 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const difference = max - min

  let h = 0

  const s = max === 0 ? 0 : difference / max
  const v = max

  if (difference !== 0) {
    switch (max) {
      case r:
        h = (g - b) / difference + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / difference + 2
        break
      case b:
        h = (r - g) / difference + 4
        break
    }

    h /= 6
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
  }
}

export function hexToHsv(hex) {
  const rgb = hexToRgb(hex)

  if (!rgb) {
    return null
  }

  return {
    ...rgbToHsv(rgb),
    a: rgb.a,
  }
}

export function hsvToHex({ h, s, v, a = 1 }) {
  return rgbToHex(hsvToRgb(h, s, v), a)
}

export function normalizeColor(color) {
  return color === 'transparent' ? FALLBACK_COLOR : color
}
