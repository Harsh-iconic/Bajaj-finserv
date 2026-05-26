import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import TicketCard from './TicketCard';
import { STATUS_LABELS } from '../constants';
import styles from './BoardColumn.module.css';

const BoardColumn = ({ status, tickets }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: status,
    data: { status }
  });

  return (
    <div className={styles.columnWrapper}>
      <div className={styles.header}>
        <h3 className={styles.title}>{STATUS_LABELS[status]}</h3>
        <span className={styles.count}>{tickets.length}</span>
      </div>
      
      <div 
        ref={setNodeRef} 
        className={`${styles.droppableArea} ${isOver ? styles.isOver : ''}`}
      >
        {tickets.map(ticket => (
          <TicketCard key={ticket._id} ticket={ticket} />
        ))}
      </div>
    </div>
  );
};

export default BoardColumn;
