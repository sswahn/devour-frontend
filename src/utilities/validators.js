import validator from './validator'

export const editor = {
  cardText(value) {
    return validator(value, 'cardText', {
      isString: true,
      minLength: 1,
      maxLength: 600
    })
  },
  captionText(value) { 
    return validator(value, 'captionText', {
      isString: true,
      minLength: 1,
      maxLength: 200,
      required: true
    })
  },
  start(value) {
    return validator(value, 'start', {
      isNumber: true,
      minDigits: 4,
      maxDigits: 4,
      required: true
    })
  },
  end(value) {
    return validator(value, 'end', {
      isNumber: true,
      minDigits: 4,
      maxDigits: 4,
      required: true
    })
  }
}
