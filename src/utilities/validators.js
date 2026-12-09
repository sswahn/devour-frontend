import { validator } from './validator'

// use schema with field instead of functions
// then import schemas ans use one validation function
// keep scema in related component directory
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

export const publisher = {
  location(value) {
    return validator(value, 'location', {
      isString: true,
      minLength: 1,
      maxLength: 500,
      required: true
    })
  },
  description(value) {
    return validator(value, 'description', {
      isString: true,
      minLength: 1,
      maxLength: 1000,
      required: true
    })
  }
}
