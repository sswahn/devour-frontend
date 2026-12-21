
const TIME_PATTERN = /^(?:(?:[0-5]?\d)?\.\d{1,2}|[0-5]?\d|60(?:\.0{1,2})?)$/

export const createFormatSchema = () => ({
  start: {
    required: true,
    hasLetters: false
  },
  end: {
    required: true,
    hasLetters: false
  }
})

export const createIndividualSchema = duration => ({
  start: {
    required: true,
    hasLetters: false,
    nonNegative: true,
    pattern: TIME_PATTERN,
    beforeDuration: duration,
  },
  end: {
    required: true,
    nonNegative: true,
    pattern: TIME_PATTERN,
    withinDuration: duration,
  }
})

export const createComparisonSchema = (start, end) => ({
  start: {
    beforeEnd: end,
    minDuration: { otherValue: end, field: 'start', min: 1 }
  },
  end: {
    afterStart: start,
    minDuration: { otherValue: start, field: 'end', min: 1 }
  }
})
