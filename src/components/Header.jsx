import React from 'react';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <img className={styles.logo} src="/logo.svg" alt="" width="32" height="32" />
        <span className={styles.name}>Cloud Hospital</span>
      </div>
      <span className={styles.user}>Admin</span>
    </header>
  );
}
