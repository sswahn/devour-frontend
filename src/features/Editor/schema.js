
export const schema = { 
  text: {
    isString: true,
    minLength: 1,
    maxLength: 200,
    required: true
  },
  start: {
    isNumber: true,
    minDigits: 4,
    maxDigits: 4,
    required: true
  },
  end: {
    isNumber: true,
    minDigits: 4,
    maxDigits: 4,
    required: true
  }
}
