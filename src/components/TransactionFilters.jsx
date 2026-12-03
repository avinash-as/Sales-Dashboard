import React from 'react';
import PropTypes from 'prop-types';
import FilterField from './FilterField';
import { CHANNEL_OPTIONS, STATUS_OPTIONS } from '../utils/transactions';
import styles from './TransactionFilters.module.css';

const SORT_OPTIONS = [
  { value: 'date:asc', label: 'Date: oldest first' },
  { value: 'date:desc', label: 'Date: newest first' },
  { value: 'amount_inr:asc', label: 'Amount: low to high' },
  { value: 'amount_inr:desc', label: 'Amount: high to low' },
];

function Options({ values }) {
  return values.map((value) => <option key={value} value={value}>{value}</option>);
}

Options.propTypes = { values: PropTypes.arrayOf(PropTypes.string).isRequired };

export default function TransactionFilters({
  search, status, channel, sort, onFilterChange, onSortChange,
}) {
  const handleSort = (event) => {
    const [key, direction] = event.target.value.split(':');
    onSortChange(key, direction);
  };

  return (
    <div className={styles.filters}>
      <FilterField id="tx-search" label="Search by ID or service" className={styles.wide}>
        <input
          id="tx-search"
          type="search"
          placeholder="Search transactions…"
          value={search}
          onChange={(event) => onFilterChange('search', event.target.value)}
        />
      </FilterField>
      <FilterField id="tx-status" label="Status" className={styles.regular}>
        <select
          id="tx-status"
          value={status}
          onChange={(event) => onFilterChange('status', event.target.value)}
        >
          <Options values={STATUS_OPTIONS} />
        </select>
      </FilterField>
      <FilterField id="tx-channel" label="Channel" className={styles.regular}>
        <select
          id="tx-channel"
          value={channel}
          onChange={(event) => onFilterChange('channel', event.target.value)}
        >
          <Options values={CHANNEL_OPTIONS} />
        </select>
      </FilterField>
      {/* Mobile-only: the table header sort buttons are hidden in the stacked layout. */}
      <FilterField id="tx-sort" label="Sort by" className={styles.mobileSort}>
        <select id="tx-sort" value={`${sort.key}:${sort.direction}`} onChange={handleSort}>
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </FilterField>
    </div>
  );
}

TransactionFilters.propTypes = {
  search: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  channel: PropTypes.string.isRequired,
  sort: PropTypes.shape({ key: PropTypes.string, direction: PropTypes.string }).isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onSortChange: PropTypes.func.isRequired,
};
