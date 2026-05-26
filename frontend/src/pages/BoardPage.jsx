import React, { useEffect, useState } from 'react';
import { DndContext, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useTicketStore } from '../store/useTicketStore';
import { TICKET_STATUSES } from '../constants';
import BoardColumn from '../components/BoardColumn';
import TicketCard from '../components/TicketCard';
import FilterBar from '../components/FilterBar';
import StatsStrip from '../components/StatsStrip';
import TicketForm from '../components/TicketForm';
import styles from './BoardPage.module.css';

const BoardPage = () => {
  const { tickets, fetchTickets, updateTicketStatus, loading, error, clearError } = useTicketStore();
  const [activeTicket, setActiveTicket] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const handleDragStart = (event) => {
    const { active } = event;
    const ticket = tickets.find(t => t._id === active.id);
    setActiveTicket(ticket);
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    setActiveTicket(null);

    if (!over) return;

    const ticketId = active.id;
    const newStatus = over.id; // We set the column id as the status
    const currentTicket = tickets.find(t => t._id === ticketId);

    if (currentTicket && currentTicket.status !== newStatus) {
      try {
        await updateTicketStatus(ticketId, newStatus);
      } catch (err) {
        console.error("Failed to update status", err);
        // Error is handled in store, but we could trigger a toast here
      }
    }
  };

  // Group tickets by status
  const ticketsByStatus = Object.values(TICKET_STATUSES).reduce((acc, status) => {
    acc[status] = tickets.filter(t => t.status === status);
    return acc;
  }, {});

  return (
    <div className={styles.boardContainer}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>DeskFlow</h1>
          <p className={styles.subtitle}>Support Ticket Triage</p>
        </div>
        <button 
          className={styles.createBtn}
          onClick={() => setIsFormOpen(true)}
        >
          + New Ticket
        </button>
      </header>

      {error && (
        <div className={styles.errorBanner}>
          {error}
          <button onClick={clearError}>✕</button>
        </div>
      )}

      <StatsStrip />
      <FilterBar />

      {loading && tickets.length === 0 ? (
        <div className={styles.loading}>Loading tickets...</div>
      ) : (
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className={styles.board}>
            {Object.values(TICKET_STATUSES).map(status => (
              <BoardColumn 
                key={status} 
                status={status} 
                tickets={ticketsByStatus[status]} 
              />
            ))}
          </div>
          
          <DragOverlay>
            {activeTicket ? <TicketCard ticket={activeTicket} /> : null}
          </DragOverlay>
        </DndContext>
      )}

      {isFormOpen && (
        <TicketForm onClose={() => setIsFormOpen(false)} />
      )}
    </div>
  );
};

export default BoardPage;
