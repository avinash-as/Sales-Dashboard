import React from 'react';
import PropTypes from 'prop-types';
import StatusBox from './StatusBox';
import styles from './States.module.css';

export default function EmptyState({ title, message }) {
  return (
    <StatusBox role="status" tone="neutral">
      <p className={styles.title}>{title}</p>
      <p className={styles.message}>{message}</p>
    </StatusBox>
  );
}

EmptyState.propTypes = {
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
};
