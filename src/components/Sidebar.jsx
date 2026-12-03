import React from 'react';
import PropTypes from 'prop-types';
import styles from './Sidebar.module.css';

const LINKS = [
  { id: 'sales-overview', label: 'Sales overview' },
  { id: 'transactions', label: 'Transactions' },
];

export default function Sidebar({ activeId, onNavigate }) {
  return (
    <nav className={styles.sidebar} aria-label="Dashboard sections">
      <p className={styles.heading}>Workspace</p>
      <ul className={styles.list}>
        {LINKS.map((link) => (
          <li key={link.id}>
            <a
              className={`${styles.link} ${activeId === link.id ? styles.active : ''}`}
              href={`#${link.id}`}
              aria-current={activeId === link.id ? 'location' : undefined}
              onClick={() => onNavigate(link.id)}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

Sidebar.propTypes = {
  activeId: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};
