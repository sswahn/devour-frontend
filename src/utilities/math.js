
export const add = (a, b) => {
  const toInteger = value => {
    const [whole, decimal = ''] = String(value).split('.')
    return BigInt(whole + decimal.padEnd(2, '0'))
  }
  const result = toInteger(a) + toInteger(b)
  return `${result / 100n}.${String(result % 100n).padStart(2, '0')}`
}
