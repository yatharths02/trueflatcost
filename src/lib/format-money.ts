export function formatCompactINR(value: number): string {
  if (!Number.isFinite(value)) return '₹0';

  const absolute = Math.abs(value);
  const sign = value < 0 ? '−' : '';
  const roundedLakhs = Math.round(absolute / 100000);

  if (roundedLakhs >= 100) {
    return `${sign}₹${(roundedLakhs / 100).toFixed(2)} Cr`;
  }
  if (absolute >= 100000) {
    return `${sign}₹${(absolute / 100000).toFixed(2)} L`;
  }
  return `${sign}₹${Math.round(absolute).toLocaleString('en-IN')}`;
}
