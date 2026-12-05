export function formatMad(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} MAD`;
}
