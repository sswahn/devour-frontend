const DECIMAL_PATTERN = /^\+?(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/

export const toInteger = value => {
  const decimal = String(value).trim()
  console.log('decimal: ', decimal)
  if (!DECIMAL_PATTERN.test(decimal)) {
    throw new TypeError('Expected a nonnegative decimal with at most two decimal places.')
  }
  const [whole, fraction = ''] = decimal.split('.')
  return BigInt((whole || '0') + fraction.padEnd(2, '0'))
}

const formatDecimal = value => {
  const whole = value / 100n
  const fraction = value % 100n
  return `${whole}.${String(fraction).padStart(2, '0')}`
}

export const add = (a, b) => 
  formatDecimal(toInteger(a) + toInteger(b))


export const subtract = (a, b) => 
  formatDecimal(toInteger(a) - toInteger(b))

