
export const textSchema = { 
  text: {
    required: true,
    isString: true,
    minLength: 1,
    maxLength: 200
  }
}

export const startSchema = {  
  start: {
    required: true,
    isNumber: true,
    minDigits: 1,
    maxDigits: 4
  }
}

export const endSchema = {
  end: {
    required: true,
    isNumber: true,
    minDigits: 1,
    maxDigits: 4
  }
}
