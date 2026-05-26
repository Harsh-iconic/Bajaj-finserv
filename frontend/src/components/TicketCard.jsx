import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Clock, AlertCircle } from 'lucide-react';
import { formatAge, getPriorityColor } from '../utils/formatters';
import styles from './TicketCard.module.css';

const TicketCard = ({ ticket }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: ticket._id,
    data: ticket
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 999,
  } : undefined;

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...listeners} 
      {...attributes}
      className={`${styles.card} ${isDragging ? styles.dragging : ''} ${ticket.slaBreached ? styles.breached : ''}`}
    >
      <div className={styles.header}>
        <span className={styles.priority} style={{ backgroundColor: getPriorityColor(ticket.priority) }} />
        <span className={styles.subject} title={ticket.subject}>{ticket.subject}</span>
      </div>
      
      <p className={styles.description}>{ticket.description}</p>
      
      <div className={styles.footer}>
        <div className={styles.age}>
          <Clock size={14} />
          <span>{formatAge(ticket.ageMinutes)}</span>
        </div>
        {ticket.slaBreached && (
          <div className={styles.breachBadge}>
            <AlertCircle size={14} />
            <span>SLA Breached</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;
