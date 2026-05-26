import mongoose from 'mongoose';
import { TICKET_PRIORITIES, TICKET_STATUSES } from '../constants/ticket.constants.js';
import { calculateTicketAge, checkSLABreach } from '../helpers/ticket.helper.js';

const ticketSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  customerEmail: {
    type: String,
    required: [true, 'Customer email is required'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
  },
  priority: {
    type: String,
    enum: Object.values(TICKET_PRIORITIES),
    required: true,
  },
  status: {
    type: String,
    enum: Object.values(TICKET_STATUSES),
    default: TICKET_STATUSES.OPEN,
  },
  resolvedAt: {
    type: Date,
    default: null,
  }
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for derived fields (these are computed on the fly, not stored)
ticketSchema.virtual('ageMinutes').get(function() {
  return calculateTicketAge(this.createdAt, this.resolvedAt);
});

ticketSchema.virtual('slaBreached').get(function() {
  const ageMins = calculateTicketAge(this.createdAt, this.resolvedAt);
  return checkSLABreach(this.priority, ageMins);
});

export const Ticket = mongoose.model('Ticket', ticketSchema);
