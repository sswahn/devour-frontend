import { validator } from './validator'

// use schema with field instead of functions
// then import schemas ans use one validation function
// keep scema in related component directory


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
