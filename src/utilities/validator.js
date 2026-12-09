
const createValidationError = (field, message) =>
  Object.assign(new Error(message), {
    name: 'ValidationError',
    field
  })

const GRAPHEME_SEGMENTER = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

const getGraphemeLength = value =>
  [...GRAPHEME_SEGMENTER.segment(value)].length

const rules = {
  isString: value => typeof value === 'string',
  
  isNumber: value => Number.isFinite(value),

  isUsername: value =>
    typeof value === 'string' &&
    /^[\p{L}\p{Nd}]\p{M}*(?:_?[\p{L}\p{Nd}]\p{M}*)*$/u.test(value.normalize('NFKC')),
    
  isEmail: value =>
    typeof value === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(value),

  isPhone: value =>
    typeof value === 'string' &&
    /^\+?[\p{Nd}\s().-]+$/u.test(value) &&
    /\p{Nd}/u.test(value),

  minLength: (value, min) =>
    typeof value === 'string' &&
    value.length >= min &&
    getGraphemeLength(value) >= min,

  maxLength: (value, max) =>
    typeof value === 'string' &&
    value.length <= max * 12 &&
    (value.length <= max || getGraphemeLength(value) <= max),

  minDigits: (value, min) =>
    Number.isFinite(value) &&
    String(Math.abs(value)).replace('.', '').length >= min,

  maxDigits: (value, max) =>
    Number.isFinite(value) &&
    String(Math.abs(value)).replace('.', '').length <= max,

  required: (value, isRequired) =>
    !isRequired ||
    (value !== undefined &&
      value !== null &&
      (typeof value !== 'string' || value.trim() !== '')),

  pattern: (value, regex) =>
    typeof value === 'string' &&
    regex instanceof RegExp &&
    new RegExp(regex.source, regex.flags.replace(/[gy]/g, '')).test(value),
}

const errorMessages = {
  required: () => 'This field is required.',
  isNumber: () => 'Value must be a valid number.',
  isString: () => 'Value must be a string.',
  isUsername: () => 'Please enter a valid username.',
  isEmail: () => 'Please enter a valid email address.',
  isPhone: () => 'Please enter a valid phone number.',
  minLength: min => `Must be at least ${min} characters.`,
  maxLength: max => `Must be no more than ${max} characters.`,
  minDigits: min => `Must contain at least ${min} digits.`,
  maxDigits: max => `Must contain no more than ${max} digits.`,
  pattern: () => 'Value does not match the required format.',
}

export const validator = (value, schema) => {
  if (!schema || typeof schema !== 'object' || Array.isArray(schema)) {
    throw new TypeError('Validation schema must be an object.')
  }
  
  const [ field ] = Object.keys(schema)
  
  for (const [ruleKey, ruleValue] of Object.entries(schema[field])) {
    const ruleFn = rules[ruleKey]

    if (!ruleFn) {
      throw new Error(`Unknown validation rule: "${ruleKey}"`)
    }

    const isValid = ruleFn(value, ruleValue)

    if (!isValid) {
      const message = errorMessages[ruleKey](ruleValue)
      throw createValidationError(field, message)
    }
  }

  return value
}
