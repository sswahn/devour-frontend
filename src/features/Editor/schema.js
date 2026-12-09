
export { 
  text: {
    isString: true,
    minLength: 1,
    maxLength: 200,
    required: true
  }
}

export {  
  start: {
    isNumber: true,
    minDigits: 4,
    maxDigits: 4,
    required: true
  }
}

export {
  end: {
    isNumber: true,
    minDigits: 4,
    maxDigits: 4,
    required: true
  }
}
