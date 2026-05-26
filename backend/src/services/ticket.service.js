import { Ticket } from '../models/Ticket.js';
import { ApiError } from '../utils/ApiError.js';
import { validateTransition } from '../helpers/ticket.helper.js';
import { TICKET_STATUSES } from '../constants/ticket.constants.js';

export const createTicket = async (ticketData) => {
  const ticket = await Ticket.create(ticketData);
  return ticket;
};

export const getTickets = async (filters) => {
  const { status, priority, breached } = filters;
  const query = {};

  if (status) query.status = status;
  if (priority) query.priority = priority;

  // We have to filter breached tickets differently because slaBreached is a virtual property.
  // We fetch all matching normal query first, then filter in memory (or we could write a complex aggregation, 
  // but for simplicity and readability here, we map and filter if breached is true).
  
  // NOTE: In a true massive-scale production app, slaBreached would be updated via a cron job
  // or evaluated in an aggregation pipeline. Given the requirements, computing on the fly is required.
  let tickets = await Ticket.find(query).sort({ createdAt: -1 });

  if (breached === 'true') {
    tickets = tickets.filter(t => t.slaBreached === true);
  } else if (breached === 'false') {
    tickets = tickets.filter(t => t.slaBreached === false);
  }

  return tickets;
};

export const updateTicket = async (id, updateData) => {
  const ticket = await Ticket.findById(id);
  if (!ticket) {
    throw new ApiError(404, 'Ticket not found');
  }

  // Handle status transition logic
  if (updateData.status && updateData.status !== ticket.status) {
    if (!validateTransition(ticket.status, updateData.status)) {
      throw new ApiError(400, `Invalid transition from ${ticket.status} to ${updateData.status}`);
    }

    // Handle resolvedAt logic
    if (updateData.status === TICKET_STATUSES.RESOLVED) {
      updateData.resolvedAt = new Date();
    } else if (ticket.status === TICKET_STATUSES.RESOLVED && updateData.status !== TICKET_STATUSES.RESOLVED) {
      // If moving back from resolved, clear the resolvedAt
      updateData.resolvedAt = null;
      // In Mongoose, you have to use $unset to completely remove or set to null. 
      // Setting to null works fine for our virtual getter logic.
    }
  }

  Object.assign(ticket, updateData);
  await ticket.save();

  return ticket;
};

export const deleteTicket = async (id) => {
  const ticket = await Ticket.findByIdAndDelete(id);
  if (!ticket) {
    throw new ApiError(404, 'Ticket not found');
  }
  return ticket;
};

export const getTicketStats = async () => {
  const tickets = await Ticket.find({});
  
  const stats = {
    total: tickets.length,
    byStatus: {
      [TICKET_STATUSES.OPEN]: 0,
      [TICKET_STATUSES.IN_PROGRESS]: 0,
      [TICKET_STATUSES.RESOLVED]: 0,
      [TICKET_STATUSES.CLOSED]: 0,
    },
    breachedOpen: 0
  };

  tickets.forEach(t => {
    stats.byStatus[t.status]++;
    if (t.status !== TICKET_STATUSES.CLOSED && t.status !== TICKET_STATUSES.RESOLVED && t.slaBreached) {
      stats.breachedOpen++;
    }
  });

  return stats;
};
