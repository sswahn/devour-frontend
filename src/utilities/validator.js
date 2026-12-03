const createValidationError = (field, message) => Object.assign(new Error(message), { name: "ValidationError", field })

const rules = {
  required: value => value !== undefined && value !== null && String(value).trim() !== '',
  isString: value => typeof value === 'string',
  isNumber: value => typeof value === 'number' && !Number.isNaN(value),
  minLength: (value, min) => String(value).length >= min,
  maxLength: (value, max) => String(value).length <= max,
}

// 2. Custom error messages
const errorMessages = {
  required: () => 'This field is required.',
  isNumber: () => 'Value must be a valid number.',
  isString: () => 'Value must be a string.',
  minLength: (min) => `Must be at least ${min} characters.`,
  maxLength: (max) => `Must be no more than ${max} characters.`,
}

export const validator = (value, schema) => {
  const errors = []

  for (const [ruleName, ruleParam] of Object.entries(schema)) {
    const ruleFn = rules[ruleName]
    
    if (!ruleFn) {
      throw new Error(`Unknown validation rule: "${ruleName}"`)
    }

    const isValid = ruleFn(schema.value, ruleParam)
    
    if (!isValid) {
      const message = errorMessages[ruleName] 
        ? errorMessages[ruleName](ruleParam) 
        : `Failed validation: ${ruleName}`
      errors.push(message)
    }
  }

  if (errors.length) {
    throw createValidationError(errors) // this needs attention/rework
  }

  return value
}

/*
example usage:
  const text = validator(some.text, {
    isNumber: true,
    minLength: 2,
    maxLength: 200,
    required: true
  })
*/



