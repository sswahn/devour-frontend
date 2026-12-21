
export const formatTime = milliseconds => {
  const totalCentiseconds = Math.max(0, Math.ceil(milliseconds / 10))
  const mins = Math.floor(totalCentiseconds / 6000)
  const secs = Math.floor((totalCentiseconds % 6000) / 100)
  const centisecs = totalCentiseconds % 100
  const pad = n => String(n).padStart(2, '0')
  return `${pad(mins)}:${pad(secs)}.${pad(centisecs)}`
}
