export function formatCurrency(value: number | string) {
  const n = typeof value === 'string' ? Number(value) : value;
  if (isNaN(n)) return String(value);
  // Deterministic thousands separator without relying on Intl implementations
  const parts = Math.round(n).toString().split('');
  let res = '';
  let count = 0;
  for (let i = parts.length - 1; i >= 0; i--) {
    res = parts[i] + res;
    count++;
    if (count === 3 && i !== 0) {
      res = ',' + res;
      count = 0;
    }
  }
  return res;
}

export function formatDate(dateInput: string | number | Date) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  try {
    const d = typeof dateInput === 'string' || typeof dateInput === 'number' ? new Date(dateInput) : dateInput;
    if (Number.isNaN(d.getTime())) return String(dateInput);
    const day = d.getDate();
    const month = monthNames[d.getMonth()];
    const year = d.getFullYear();
    return `${month} ${day}, ${year}`;
  } catch {
    return String(dateInput);
  }
}
