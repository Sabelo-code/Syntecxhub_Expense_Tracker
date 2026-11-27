export function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}