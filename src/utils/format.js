const currency = new Intl.NumberFormat('en-US');

export function formatInr(value) {
  return `₹${currency.format(value)}`;
}

export function formatCount(value) {
  return currency.format(value);
}
