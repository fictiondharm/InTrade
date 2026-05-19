export function formatBillions(value: number): string {
  if (value >= 1000) return `$${(value / 1000).toFixed(2)}T`
  return `$${value.toFixed(1)}B`
}

export function formatCompact(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(2)}T`
  return `${value.toFixed(1)}B`
}

export function getYoYGrowth(cur: number, prev: number): number {
  return ((cur - prev) / prev) * 100
}