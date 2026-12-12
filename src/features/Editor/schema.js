
export const textSchema = { 
  text: {
    isString: true,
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
