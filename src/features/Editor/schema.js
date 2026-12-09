
export const textSchema = { 
  text: {
    isString: true,
    minLength: 1,
    maxLength: 200,
    required: true
  }
}

export const startSchema = {  
  start: {
    isNumber: true,
    minDigits: 4,
    maxDigits: 4,
    required: true
  }
}

export const endSchema = {
  end: {
    isNumber: true,
    minDigits: 4,
    maxDigits: 4,
    required: true
  }
}
