import React from 'react';
import SummaryCard from './SummaryCard';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';
import requestShape from './requestShape';
import { formatCount, formatInr } from '../utils/format';
import styles from './SummaryGrid.module.css';

export default function SummaryGrid({ request }) {
  const {
    status, data, error, retry,
  } = request;
  if (status === 'loading') {
    return <LoadingState label="Loading summary…" />;
  }
  if (status === 'error') {
    return <ErrorState title="Could not load the summary" message={error} onRetry={retry} />;
  }
  const cards = [
    { label: 'Paid revenue', value: formatInr(data.gross_paid_inr) },
    { label: 'Transactions', value: formatCount(data.transaction_count) },
    { label: 'Paid', value: formatCount(data.paid_count) },
    { label: 'Pending', value: formatCount(data.pending_count) },
  ];
  return (
    <div className={styles.grid}>
      {cards.map((card) => <SummaryCard key={card.label} label={card.label} value={card.value} />)}
    </div>
  );
}

SummaryGrid.propTypes = { request: requestShape.isRequired };
