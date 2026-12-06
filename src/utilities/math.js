
const toInteger = value => {
  const [whole, decimal = ''] = String(value).split('.')
  return BigInt(whole + decimal.padEnd(2, '0'))
}

export const add = (a, b) => {
  const result = toInteger(a) + toInteger(b)
  return `${result / 100n}.${String(result % 100n).padStart(2, '0')}`
}

const toInteger = (value, precision = 2) => {
  const [whole, decimal = ''] = String(value).split('.')
  return BigInt(whole + decimal.padEnd(precision, '0'))
}

export const subtract = (a, b) => {
  const result = toInteger(a) - toInteger(b)
  return `${result / 100n}.${String(result % 100n).padStart(2, '0')}`
}

export const min = (a, b) => toInteger(a) < toInteger(b) ? String(a) : String(b)

