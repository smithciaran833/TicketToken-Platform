export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString()}`
}

export function formatNumber(num: number): string {
  return num.toLocaleString()
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString()
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
