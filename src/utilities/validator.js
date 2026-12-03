const createValidationError = errors => {
  return Object.assign(new Error('Validation failed.'), {
    name: 'ValidationError',
    errors
  })
}

const rules = {
  isString: value => typeof value === 'string',
  isNumber: value => typeof value === 'number' && !Number.isNaN(value),
  isEmail: value => typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(value),
  isPhone: value => typeof value === 'string' && /^\+?\(?\d{1,4}\)?[\s.-]?\(?\d{1,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}$/.test(value),
  minLength: (value, min) => value && String(value).length >= min,
  maxLength: (value, max) => value && String(value).length <= max,
  required: (value, isRequired) => !isRequired || (value && String(value).trim() !== ''),
  pattern: (value, regex) => typeof value === 'string' && regex.test(value),
}

const errorMessages = {
  required: () => 'This field is required.',
  isNumber: () => 'Value must be a valid number.',
  isString: () => 'Value must be a string.',
  isEmail: () => 'Value must be a valid email.',
  isPhone: () => 'Value must be a valid phone number.',
  minLength: (min) => `Must be at least ${min} characters.`,
  maxLength: (max) => `Must be no more than ${max} characters.`,
  pattern: () => 'Value does not match the required format.',
}

export const validator = (value, schema) => {
  const errors = []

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
      errors.push({
        rule: ruleKey,
        message
      })
    }
  }

  if (errors.length) {
    throw createValidationError(errors) // this needs attention/rework
  }

  return value
}

/* Example usage:
const text = validator(some.text, field, {
  text: {
    isString: true,
    minLength: 2,
    maxLength: 200,
    required: true
  }
})
*/



