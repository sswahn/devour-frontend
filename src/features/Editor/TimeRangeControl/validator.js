import { toInteger, subtract } from '../../../utilities/math'

const compare = (a, b) => {
  const left = toInteger(a)
  const right = toInteger(b)
  return left === right ? 0 : left > right ? 1 : -1
}

const rules = {
  required: value => value !== '',
  nonNegative: value => Number(value) >= 0,
  hasLetters: value => /[a-zA-Z]/.test(value),
  beforeDuration: (value, duration) => Number(value) < duration,
  withinDuration: (value, duration) => Number(value) <= duration,
  pattern: (value, pattern) => pattern.test(String(value)),
  beforeEnd: (value, end) => Number(value) < end,
  afterStart: (value, start) => Number(value) > start,
  minDuration: (value, { otherValue, field, min }) =>
    compare(field === 'start'
      ? subtract(otherValue, value)
      : subtract(value, otherValue),
      min) >= 0
  /*minDuration: (value, {otherValue, field, min}) => 
    field === 'start' 
      ? otherValue - Number(value) >= min 
      : Number(value) - otherValue >= min */
}


const errorMessages = {
  required: () => 'This field is required.',
  nonNegative: () => 'Must be a non-negative number.',
  hasLetters: () => 'Must not contain letters.',
  beforeDuration: () => 'Must begin before the video ends.',
  withinDuration: () => 'Must not exceed the video duration.',
  pattern: () => `Must be between 0 and 60 with up to two decimal places.`,
  beforeEnd: () => 'Must be before caption end time.',
  afterStart: () => 'Must be after caption start time.',
  minDuration: ({ min }) => `Caption duration must be at least ${min} second.`
}

export const validator = (value, field, schema) => {
  for (const [ruleKey, ruleValue] of Object.entries(schema[field])) {
    if (!rules[ruleKey](value, ruleValue)) {
      return { isValid: false, message: errorMessages[ruleKey](ruleValue) }
    }
  }
  return { isValid: true }
}
