
export const formatTime = microseconds => {
  const totalCentiseconds = Math.max(0, Math.ceil(milliseconds / 10000))
  const mins = Math.floor(totalCentiseconds / 6000)
  const secs = Math.floor((totalCentiseconds % 6000) / 100)
  const centisecs = totalCentiseconds % 100
  const pad = n => String(n).padStart(2, '0')
  return `${pad(mins)}:${pad(secs)}.${pad(centisecs)}`
}

export const parseTime = value => {
  const [minutes, seconds] = value.split(':')
  const [secs, centiseconds] = seconds.split('.')
  return (
    Number(minutes) * 60_000_000 +
    Number(secs) * 1_000_000 +
    Number(centiseconds) * 10000
  )
}
