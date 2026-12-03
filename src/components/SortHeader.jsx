import React from 'react';
import PropTypes from 'prop-types';
import styles from './TransactionTable.module.css';

function ariaSortValue(active, direction) {
  if (!active) return 'none';
  return direction === 'asc' ? 'ascending' : 'descending';
}

function arrowFor(active, direction) {
  if (!active) return '↕';
  return direction === 'asc' ? '▲' : '▼';
}

/** Column header with a keyboard-operable sort button and aria-sort. */
export default function SortHeader({
  label, sortKey, sort, onSort, className,
}) {
  const active = sort.key === sortKey;
  return (
    <th scope="col" aria-sort={ariaSortValue(active, sort.direction)} className={className}>
      <button type="button" className={styles.sortButton} onClick={() => onSort(sortKey)}>
        {label}
        <span aria-hidden="true" className={styles.arrow}>{arrowFor(active, sort.direction)}</span>
      </button>
    </th>
  );
}

SortHeader.propTypes = {
  label: PropTypes.string.isRequired,
  sortKey: PropTypes.string.isRequired,
  sort: PropTypes.shape({ key: PropTypes.string, direction: PropTypes.string }).isRequired,
  onSort: PropTypes.func.isRequired,
  className: PropTypes.string.isRequired,
};
