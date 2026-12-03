export const PAGE_SIZE = 10;
export const STATUS_OPTIONS = ['All', 'Paid', 'Pending', 'Refunded'];
export const CHANNEL_OPTIONS = ['All', 'Online', 'Partner', 'Desk'];

/** Case-insensitive search on ID and service plus status/channel filters. */
export function filterTransactions(rows, { search, status, channel }) {
  const term = search.trim().toLowerCase();
  return rows.filter((row) => {
    if (status !== 'All' && row.status !== status) return false;
    if (channel !== 'All' && row.channel !== channel) return false;
    if (!term) return true;
    return row.id.toLowerCase().includes(term) || row.service.toLowerCase().includes(term);
  });
}

/** Sorts a copy. Amount is compared numerically, date chronologically (ISO strings). */
export function sortTransactions(rows, { key, direction }) {
  const factor = direction === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    let diff;
    if (key === 'amount_inr') {
      diff = a.amount_inr - b.amount_inr;
    } else {
      diff = a.date.localeCompare(b.date);
    }
    if (diff !== 0) return diff * factor;
    return a.id.localeCompare(b.id);
  });
}

export function paginate(rows, page) {
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(Math.max(page, 1), pageCount);
  const start = (current - 1) * PAGE_SIZE;
  return { pageRows: rows.slice(start, start + PAGE_SIZE), page: current, pageCount };
}
