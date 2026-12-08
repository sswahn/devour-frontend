// review this logic:
export const validateData = (activeData, data) => {
  const hasOverlap = data.some(existing => {
    if (existing.id === activeData.id) {
      return false
    }
    return activeData.start < existing.end && activeData.end > existing.start
  })
  if (hasOverlap) {
    throw new Error('Data overlaps with an existing item.')
  }
  return activeData
}

  // maximum of 42 characters per line, 2 lines max
  // and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.
