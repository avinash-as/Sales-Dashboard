import React from 'react';
import PropTypes from 'prop-types';
import { SCENARIOS } from '../utils/scenario';
import styles from './DevScenarioSwitch.module.css';

/** Development-only helper (hidden in production builds) to exercise API states. */
export default function DevScenarioSwitch({ scenario, onChange }) {
  return (
    <label htmlFor="dev-scenario" className={styles.box}>
      <span>Dev test scenario</span>
      <select id="dev-scenario" value={scenario} onChange={(event) => onChange(event.target.value)}>
        {SCENARIOS.map((name) => <option key={name} value={name}>{name}</option>)}
      </select>
    </label>
  );
}

DevScenarioSwitch.propTypes = {
  scenario: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
