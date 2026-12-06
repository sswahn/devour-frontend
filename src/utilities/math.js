const PRECISION = 100n

const toInteger = value => {
  const string = String(value)
  if (!/^-?\d+(\.\d{1,2})?$/.test(string)) {
    throw new TypeError('Expected a number with up to 2 decimal places.')
  }
  const [whole, decimal = ''] = string.split('.')
  const integer = BigInt(whole + decimal.padEnd(2, '0'))
  return string.startsWith('-') ? -integer : integer
}

export const toDecimal = value => {
  const negative = value < 0n
  const absolute = negative ? -value : value
  const whole = absolute / PRECISION
  const decimal = String(absolute % PRECISION).padStart(2, '0')
  return `${negative ? '-' : ''}${whole}.${decimal}`
}

export const addExact = (a, b) => {
  return toDecimal(toInteger(a) + toInteger(b))
}

export const minExact = (a, b) => {
  const first = toInteger(a)
  const second = toInteger(b)
  return toDecimal(first < second ? first : second)
}
