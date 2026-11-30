export function formatNumber(value, separator = ',') {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, separator)
}
