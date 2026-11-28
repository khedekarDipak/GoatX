// src/lib/format.js
export const fmt = (n, dec = 2) => {
  const v = Number(n)
  const safe = Number.isFinite(v) ? v : 0
  // '\u20B9' is the rupee sign ₹ — unicode escape avoids encoding issues
  return '\u20B9' + safe.toLocaleString('en-IN', {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  })
}

export const num = (n) => {
  const v = Number(n)
  return (Number.isFinite(v) ? v : 0).toLocaleString('en-IN')
}

export const pct = (n) => {
  const v = Number(n) || 0
  return `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`
}