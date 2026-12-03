import React from 'react';
import PropTypes from 'prop-types';
import StatusBox from './StatusBox';
import styles from './States.module.css';

export default function LoadingState({ label }) {
  return (
    <StatusBox role="status" tone="neutral">
      <span className={styles.spinner} aria-hidden="true" />
      <p className={styles.title}>{label}</p>
    </StatusBox>
  );
}

LoadingState.propTypes = { label: PropTypes.string.isRequired };
