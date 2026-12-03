import React from 'react';
import PropTypes from 'prop-types';
import StatusBox from './StatusBox';
import styles from './States.module.css';

/** Announced assertively (role="alert"); always offers a Retry action. */
export default function ErrorState({ title, message, onRetry }) {
  return (
    <StatusBox role="alert" tone="error">
      <p className={styles.title}>{title}</p>
      <p className={styles.message}>{message}</p>
      <button type="button" className={styles.retry} onClick={onRetry}>Retry</button>
    </StatusBox>
  );
}

ErrorState.propTypes = {
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func.isRequired,
};
