
const createValidationError = (field, message) =>
  Object.assign(new Error(message), {
    name: 'ValidationError',
    field
  })

const rules = {
  isString: value => typeof value === 'string',
  
  isNumber: value => Number.isFinite(value),

  isUsername: value => {
    // Instantiate once at module scope instead of inside the function (much faster)
    const GRAPHEME_SEGMENTER = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    // 1. Starts with a base letter or number
    // 2. Allows up to 3 combining marks per base character (supports Hindi/Thai, blocks "Zalgo" stacking abuse)
    // 3. Single internal underscores only
    const USERNAME_FORMAT_REGEX = /^[\p{L}\p{N}]\p{M}{0,3}(?:_?[\p{L}\p{N}]\p{M}{0,3})*$/u
    if (typeof value !== 'string') {
      return { valid: false, error: 'Username must be a string' }
    }
    // NFC combines decomposed accents; NFKC additionally converts full-width/styled lookalikes (e.g., ⓐ -> a)
    const normalized = value.normalize('NFKC')
    // Length check (using grapheme clusters so Hindi/Thai vowel marks count fairly)
    const charCount = [...GRAPHEME_SEGMENTER.segment(normalized)].length
    if (charCount < 3 || charCount > 20) {
      return { valid: false, error: 'Username must be between 3 and 20 characters' }
    }
    // Format check
    if (!USERNAME_FORMAT_REGEX.test(normalized)) {
      return { valid: false, error: 'Invalid username format' }
    }
    return { valid: true }
  },
  
  isEmail: value =>
    typeof value === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(value),

  isPhone: value =>
    typeof value === 'string' &&
    /^\+?\(?\d{1,4}\)?[\s.-]?\(?\d{1,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}$/.test(value),

  minLength: (value, min) =>
    typeof value === 'string' &&
    value.length >= min,

  maxLength: (value, max) =>
    typeof value === 'string' &&
    value.length <= max,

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

export const validator = (value, field, schema) => {
  if (!schema || typeof schema !== 'object' || Array.isArray(schema)) {
    throw new TypeError('Validation schema must be an object.')
  }

  for (const [ruleKey, ruleValue] of Object.entries(schema)) {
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
