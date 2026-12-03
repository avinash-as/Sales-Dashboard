import React from 'react';
import PropTypes from 'prop-types';
import TransactionFilters from './TransactionFilters';
import TransactionTable from './TransactionTable';
import Pagination from './Pagination';
import LoadingState from './LoadingState';
import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import requestShape from './requestShape';
import useTransactionView from '../hooks/useTransactionView';
import styles from './TransactionsPanel.module.css';

function Loaded({ transactions }) {
  const {
    view, setFilter, setSort, setPage, pageRows, page, pageCount, total,
  } = useTransactionView(transactions);

  const toggleSort = (key) => setSort(key);
  const countText = total === 1 ? '1 transaction found' : `${total} transactions found`;
  const emptyMessage = transactions.length === 0
    ? 'There are no transactions for this period.'
    : 'Try changing the search or filters.';

  return (
    <>
      <TransactionFilters
        search={view.search}
        status={view.status}
        channel={view.channel}
        sort={view.sort}
        onFilterChange={setFilter}
        onSortChange={setSort}
      />
      <p className={styles.count} role="status" aria-live="polite">{countText}</p>
      {total === 0 ? (
        <EmptyState title="No transactions found" message={emptyMessage} />
      ) : (
        <>
          <TransactionTable rows={pageRows} sort={view.sort} onSort={toggleSort} />
          <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
        </>
      )}
    </>
  );
}

Loaded.propTypes = {
  transactions: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.string })).isRequired,
};

export default function TransactionsPanel({ request }) {
  const {
    status, data, error, retry,
  } = request;
  let body;
  if (status === 'loading') {
    body = <LoadingState label="Loading transactions…" />;
  } else if (status === 'error') {
    body = <ErrorState title="Could not load transactions" message={error} onRetry={retry} />;
  } else {
    body = <Loaded transactions={data.transactions} />;
  }
  return (
    <section id="transactions" className={styles.panel} aria-labelledby="transactions-title">
      <h2 id="transactions-title" className={styles.title}>Transactions</h2>
      {body}
    </section>
  );
}

TransactionsPanel.propTypes = { request: requestShape.isRequired };
