


const formatCentiseconds = totalCentiseconds => {
  const clamped = Math.max(0, Math.ceil(totalCentiseconds))
  const mins = Math.floor(clamped / 6000)
  const secs = Math.floor((clamped % 6000) / 100)
  const centisecs = clamped % 100
  const pad = n => String(n).padStart(2, '0')
  return `${pad(mins)}:${pad(secs)}.${pad(centisecs)}`
}

export const formatMilliseconds = milliseconds => 
  formatCentiseconds(milliseconds / 10)

export const formatMicroSeconds = microseconds => 
  formatCentiseconds(microseconds / 10_000)

const parseToCentiseconds = value => {
  const [minutes, seconds] = value.split(':')
  const [secs, centiseconds = '0'] = seconds.split('.')
  return (
    Number(minutes) * 6000 +
    Number(secs) * 100 +
    Number(centiseconds)
  )
}

export const parseTimeToMilliseconds = value => 
  parseToCentiseconds(value) * 10

export const parseTimeToMicroseconds = value => 
  parseToCentiseconds(value) * 10_000
