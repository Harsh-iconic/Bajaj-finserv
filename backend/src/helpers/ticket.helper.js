import { ALLOWED_TRANSITIONS, SLA_TARGETS_HOURS, TICKET_STATUSES } from '../constants/ticket.constants.js';

/**
 * Calculates the age of a ticket in minutes.
 * @param {Date} createdAt - The creation date of the ticket.
 * @param {Date|null} resolvedAt - The resolution date of the ticket, if any.
 * @returns {number} Age in minutes.
 */
export const calculateTicketAge = (createdAt, resolvedAt) => {
  const end = resolvedAt ? new Date(resolvedAt) : new Date();
  const start = new Date(createdAt);
  const diffMs = end - start;
  return Math.floor(diffMs / (1000 * 60)); // Convert ms to minutes
};

/**
 * Checks if a ticket has breached its SLA.
 * @param {string} priority - Priority of the ticket.
 * @param {number} ageMinutes - Age of the ticket in minutes.
 * @returns {boolean} True if SLA breached, false otherwise.
 */
export const checkSLABreach = (priority, ageMinutes) => {
  const slaTargetHours = SLA_TARGETS_HOURS[priority];
  if (!slaTargetHours) return false;
  
  const slaTargetMinutes = slaTargetHours * 60;
  return ageMinutes > slaTargetMinutes;
};

/**
 * Validates if a status transition is allowed.
 * @param {string} currentStatus - Current status of the ticket.
 * @param {string} newStatus - Desired new status.
 * @returns {boolean} True if valid, false otherwise.
 */
export const validateTransition = (currentStatus, newStatus) => {
  if (currentStatus === newStatus) return true; // No change
  const allowed = ALLOWED_TRANSITIONS[currentStatus];
  return allowed ? allowed.includes(newStatus) : false;
};
