import React from 'react';
import PropTypes from 'prop-types';
import styles from './TransactionFilters.module.css';

/** Label wrapping a control, so the control is programmatically labelled. */
export default function FilterField({
  id, label, className, children,
}) {
  return (
    <label htmlFor={id} className={`${styles.field} ${className}`}>
      <span>{label}</span>
      {children}
    </label>
  );
}

FilterField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  className: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
