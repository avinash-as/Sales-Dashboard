import React from 'react';
import PropTypes from 'prop-types';
import styles from './Pagination.module.css';

export default function Pagination({ page, pageCount, onPageChange }) {
  return (
    <nav className={styles.pagination} aria-label="Transactions pages">
      <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Previous</button>
      <span aria-current="page">{`${page} / ${pageCount}`}</span>
      <button type="button" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>Next</button>
    </nav>
  );
}

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  pageCount: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};
