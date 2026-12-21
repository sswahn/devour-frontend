// review this logic:
// this needs to be fixed.
export const validateData = (draft, data) => {
  const hasOverlap = data.some(existing => {
    if (existing.id === draft.id) {
      return false
    }
    return draft.start < existing.end && draft.end > existing.start
  })
  if (hasOverlap) {
    throw new Error('Data overlaps with an existing item.')
  }
  return activeData
}

  // maximum of 42 characters per line, 2 lines max
  // and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.
