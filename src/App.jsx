import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SummaryGrid from './components/SummaryGrid';
import TransactionsPanel from './components/TransactionsPanel';
import DevScenarioSwitch from './components/DevScenarioSwitch';
import useApi from './hooks/useApi';
import { getScenario, setScenarioInUrl } from './utils/scenario';
import styles from './App.module.css';

export default function App() {
  const [scenario, setScenario] = useState(getScenario);
  const [activeId, setActiveId] = useState('sales-overview');
  // Each endpoint has its own loading / error / retry state.
  const summary = useApi('/api/summary', scenario);
  const transactions = useApi('/api/transactions', scenario);

  const changeScenario = (next) => {
    setScenarioInUrl(next);
    setScenario(next);
  };

  return (
    <div className={styles.app}>
      <Header />
      <div className={styles.body}>
        <Sidebar activeId={activeId} onNavigate={setActiveId} />
        <main className={styles.main}>
          <section id="sales-overview" className={styles.overview} aria-labelledby="overview-title">
            <h1 id="overview-title" className={styles.title}>Sales overview</h1>
            <p className={styles.subtitle}>November 2026 | All channels</p>
            {import.meta.env.DEV && (
              <DevScenarioSwitch scenario={scenario} onChange={changeScenario} />
            )}
            <div className={styles.cards}>
              <SummaryGrid request={summary} />
            </div>
          </section>
          <TransactionsPanel request={transactions} />
        </main>
      </div>
    </div>
  );
}
