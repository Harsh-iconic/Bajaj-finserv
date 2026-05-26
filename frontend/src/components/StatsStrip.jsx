import React from 'react';
import { useTicketStore } from '../store/useTicketStore';
import { STATUS_LABELS } from '../constants';
import styles from './StatsStrip.module.css';

const StatsStrip = () => {
  const { stats } = useTicketStore();

  if (!stats) return null;

  return (
    <div className={styles.statsStrip}>
      <div className={styles.statItem}>
        <span className={styles.statLabel}>Total</span>
        <span className={styles.statValue}>{stats.total}</span>
      </div>
      
      {Object.entries(stats.byStatus).map(([status, count]) => (
        <div key={status} className={styles.statItem}>
          <span className={styles.statLabel}>{STATUS_LABELS[status]}</span>
          <span className={styles.statValue}>{count}</span>
        </div>
      ))}

      <div className={`${styles.statItem} ${styles.breached}`}>
        <span className={styles.statLabel}>Breached (Open)</span>
        <span className={styles.statValue}>{stats.breachedOpen}</span>
      </div>
    </div>
  );
};

export default StatsStrip;
