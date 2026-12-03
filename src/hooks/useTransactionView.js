import { useCallback, useMemo, useState } from 'react';
import { filterTransactions, paginate, sortTransactions } from '../utils/transactions';

const INITIAL = {
  search: '',
  status: 'All',
  channel: 'All',
  sort: { key: 'date', direction: 'asc' },
  page: 1,
};

/** Owns search / filter / sort / page state and derives the visible rows. */
export default function useTransactionView(transactions) {
  const [view, setView] = useState(INITIAL);

  // Every filter or sort change returns the user to page 1.
  const setFilter = useCallback((name, value) => {
    setView((prev) => ({ ...prev, [name]: value, page: 1 }));
  }, []);

  const setSort = useCallback((key, direction) => {
    setView((prev) => {
      const flipped = prev.sort.direction === 'asc' ? 'desc' : 'asc';
      const next = direction || (prev.sort.key === key ? flipped : 'asc');
      return { ...prev, sort: { key, direction: next }, page: 1 };
    });
  }, []);

  const setPage = useCallback((page) => setView((prev) => ({ ...prev, page })), []);

  const {
    search, status, channel, sort, page: requestedPage,
  } = view;
  const filtered = useMemo(
    () => filterTransactions(transactions, { search, status, channel }),
    [transactions, search, status, channel],
  );
  const sorted = useMemo(() => sortTransactions(filtered, sort), [filtered, sort]);
  const { pageRows, page, pageCount } = useMemo(
    () => paginate(sorted, requestedPage),
    [sorted, requestedPage],
  );

  return {
    view, setFilter, setSort, setPage, pageRows, page, pageCount, total: sorted.length,
  };
}
