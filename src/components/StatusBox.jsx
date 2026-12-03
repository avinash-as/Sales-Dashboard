import React from 'react';
import PropTypes from 'prop-types';
import styles from './StatusBox.module.css';

/** Shared panel for loading / empty / error feedback. `role` controls how it is announced. */
export default function StatusBox({ role, tone, children }) {
  return (
    <div className={`${styles.box} ${tone === 'error' ? styles.error : ''}`} role={role}>
      {children}
    </div>
  );
}

StatusBox.propTypes = {
  role: PropTypes.oneOf(['status', 'alert']).isRequired,
  tone: PropTypes.oneOf(['neutral', 'error']).isRequired,
  children: PropTypes.node.isRequired,
};
