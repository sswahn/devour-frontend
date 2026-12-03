const createValidationError = (field, message) => Object.assign(new Error(message), { name: "ValidationError", field })


const rules = {
  required: (value, isRequired) => {
    return value !== undefined && value !== null && String(value).trim() !== ''
  },
  isString: (value, expected) => {
    return typeof value === 'string'
  },
  isNumber: (value, expected) => {
    return typeof value === 'number' && !Number.isNaN(value)
  },
  minLength: (value, min) => {
    return String(value).length >= min
  },
  maxLength: (value, max) => {
    return String(value).length <= max
  },
}

// 2. Custom error messages
const errorMessages = {
  required: () => 'This field is required.',
  isNumber: () => 'Value must be a valid number.',
  isString: () => 'Value must be a string.',
  minLength: (min) => `Must be at least ${min} characters.`,
  maxLength: (max) => `Must be no more than ${max} characters.`,
}

export const validator = schema => {
  const errors = []

  for (const [ruleName, ruleParam] of Object.entries(schema)) {
    const ruleFn = rules[ruleName]
    
    if (!ruleFn) {
      throw new Error(`Unknown validation rule: "${ruleName}"`)
    }

    const isValid = ruleFn(value, ruleParam)
    
    if (!isValid) {
      const message = errorMessages[ruleName] 
        ? errorMessages[ruleName](ruleParam) 
        : `Failed validation: ${ruleName}`
      errors.push(message)
    }
  }

  if (errors.length) {
    throw new ValidationError(errors)
  }

  const key = ['isNumber', 'isString', 'propC'].find((key) => Object.hasOwn(obj, key))
  
  return schema[key]
}

/*
example usage:
  const text = validator({
    isNumber: some.int,
    minLength: 2,
    maxLength: 200,
    required: true
  })
*/



