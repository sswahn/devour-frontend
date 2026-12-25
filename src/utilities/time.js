
const pad = n => String(n).padStart(2, '0')

const formatCentiseconds = totalCentiseconds => {
  const clamped = Math.max(0, Math.ceil(totalCentiseconds))
  const mins = Math.floor(clamped / 6000)
  const secs = Math.floor((clamped % 6000) / 100)
  const centisecs = clamped % 100

  return `${pad(mins)}:${pad(secs)}.${pad(centisecs)}`
}

export const formatMilliseconds = milliseconds => 
  formatCentiseconds(milliseconds / 10)

export const formatMicroSeconds = microseconds => 
  formatCentiseconds(microseconds / 10_000)

export const parseTime = value => {
  const [minutes, seconds] = value.split(':')
  const [secs, centiseconds] = seconds.split('.')
  return (
    Number(minutes) * 60_000_000 +
    Number(secs) * 1_000_000 +
    Number(centiseconds) * 10000
  )
}
