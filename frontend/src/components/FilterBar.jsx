import React from 'react';
import { useTicketStore } from '../store/useTicketStore';
import { TICKET_PRIORITIES, TICKET_STATUSES } from '../constants';
import styles from './FilterBar.module.css';

const FilterBar = () => {
  const { filters, setFilters } = useTicketStore();

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ [name]: value });
  };

  return (
    <div className={styles.filterBar}>
      <div className={styles.filterGroup}>
        <label>Status</label>
        <select name="status" value={filters.status} onChange={handleFilterChange}>
          <option value="">All Statuses</option>
          {Object.values(TICKET_STATUSES).map(status => (
            <option key={status} value={status}>{status.replace('_', ' ').toUpperCase()}</option>
          ))}
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label>Priority</label>
        <select name="priority" value={filters.priority} onChange={handleFilterChange}>
          <option value="">All Priorities</option>
          {Object.values(TICKET_PRIORITIES).map(p => (
            <option key={p} value={p}>{p.toUpperCase()}</option>
          ))}
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label>SLA Breached</label>
        <select name="breached" value={filters.breached} onChange={handleFilterChange}>
          <option value="">All Tickets</option>
          <option value="true">Breached Only</option>
          <option value="false">Healthy Only</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
