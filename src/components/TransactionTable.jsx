import React from 'react';
import PropTypes from 'prop-types';
import SortHeader from './SortHeader';
import { formatInr } from '../utils/format';
import styles from './TransactionTable.module.css';

export default function TransactionTable({ rows, sort, onSort }) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <caption className={styles.srOnly}>Transactions for November 2026</caption>
        <thead>
          <tr>
            <th scope="col">Transaction ID</th>
            <th scope="col">Service</th>
            <th scope="col">Channel</th>
            <SortHeader label="Date" sortKey="date" sort={sort} onSort={onSort} className={styles.dateCol} />
            <th scope="col">Status</th>
            <SortHeader label="Amount" sortKey="amount_inr" sort={sort} onSort={onSort} className={styles.amountCol} />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row" className={styles.id} data-label="ID">{row.id}</th>
              <td data-label="Service">{row.service}</td>
              <td data-label="Channel">{row.channel}</td>
              <td data-label="Date">{row.date}</td>
              <td data-label="Status"><span className={`${styles.badge} ${styles[row.status.toLowerCase()]}`}>{row.status}</span></td>
              <td className={styles.amount} data-label="Amount">{formatInr(row.amount_inr)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

TransactionTable.propTypes = {
  rows: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    date: PropTypes.string,
    service: PropTypes.string,
    channel: PropTypes.string,
    amount_inr: PropTypes.number,
    status: PropTypes.string,
  })).isRequired,
  sort: PropTypes.shape({ key: PropTypes.string, direction: PropTypes.string }).isRequired,
  onSort: PropTypes.func.isRequired,
};
