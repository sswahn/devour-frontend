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
