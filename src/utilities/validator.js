/* Example usage:

const text = validator(some.text, field, {
  isString: true,
  minLength: 2,
  maxLength: 200,
  required: true
})

*/

const createValidationError = (field, message) => {
  return Object.assign(new Error(message), {
    name: 'ValidationError',
    field
  })
}

const rules = {
  isString: value => typeof value === 'string',
  isNumber: value => typeof value === 'number' && !Number.isNaN(value),
  isUsername: value => typeof value === 'string' && /^[\p{L}\p{N}](?:[\p{L}\p{N}_]*[\p{L}\p{N}])?$/u.test(value),
  isEmail: value => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(value),
  isPhone: value => typeof value === 'string' && /^\+?\(?\d{1,4}\)?[\s.-]?\(?\d{1,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}$/.test(value),
  minLength: (value, min) => typeof value === 'string' && value.length >= min,
  maxLength: (value, max) => typeof value === 'string' && value.length <= max,
  minDigits: (value, min) => Number.isFinite(value) && String(Math.abs(value)).replace('.', '').length >= min,
  maxDigits: (value, max) => Number.isFinite(value) && String(Math.abs(value)).replace('.', '').length <= max,
  required: (value, isRequired) => !isRequired || (value !== undefined && value !== null && String(value).trim() !== ''),
  pattern: (value, regex) => typeof value === 'string' && new RegExp(regex.source, regex.flags.replace(/[gy]/g, '')).test(value),
}

const errorMessages = {
  required: () => 'This field is required.',
  isNumber: () => 'Value must be a valid number.',
  isString: () => 'Value must be a string.',
  isUsername: () => 'Username must be a valid format.',
  isEmail: () => 'Email must be a valid format.',
  isPhone: () => 'Phone must be a valid format.',
  minLength: min => `Must be at least ${min} characters.`,
  maxLength: max => `Must be no more than ${max} characters.`,
  minDigits: min => `Must contain at least ${min} digits.`,
  maxDigits: max => `Must contain no more than ${max} digits.`,
  pattern: () => 'Value does not match the required format.',
}

export const validator = (value, field, schema) => {
  for (const [ruleKey, ruleValue] of Object.entries(schema)) {
    const ruleFn = rules[ruleKey]
    
    if (!ruleFn) {
      throw new Error(`Unknown validation rule: "${ruleKey}"`)
    }

    const isValid = ruleFn(value, ruleValue)
    
    if (!isValid) {
      const message = errorMessages[ruleKey] 
        ? errorMessages[ruleKey](ruleValue) 
        : `Failed validation: ${ruleKey}`
      throw createValidationError(field, message)
    }
  }
  return value
}
