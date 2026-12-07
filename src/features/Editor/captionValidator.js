// second param is from useCaptions hook
export const validateCaption = (caption, captions) => {
  const hasOverlap = captions.some(existing => {
    if (existing.id === caption.id) {
      return false
    }
    return caption.start < existing.end && caption.end > existing.start
  })
  if (hasOverlap) {
    throw new Error('Caption overlaps with an existing caption.')
  }
  return caption
}

  // maximum of 42 characters per line, 2 lines max
  // and a reading speed around 15–20 characters per second (CPS) so viewers have time to read.
