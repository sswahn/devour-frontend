const DECIMAL_PATTERN = /^\+?(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/

export const toInteger = value => {
  const decimal = String(value).trim()

  if (!DECIMAL_PATTERN.test(decimal)) {
    throw new TypeError('Expected a nonnegative decimal with at most two decimal places.')
  }
  const [whole, fraction = ''] = decimal.split('.')
  return BigInt((whole || '0') + fraction.padEnd(2, '0'))
}

export const add = (a, b) => {
  const result = toInteger(a) + toInteger(b)
  return `${result / 100n}.${String(result % 100n).padStart(2, '0')}`
}

export const subtract = (a, b) => {
  const result = toInteger(a) - toInteger(b)
  return `${result / 100n}.${String(result % 100n).padStart(2, '0')}`
}

export const min = (a, b) => toInteger(a) < toInteger(b) ? String(a) : String(b)

