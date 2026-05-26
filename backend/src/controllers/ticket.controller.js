import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import * as ticketService from '../services/ticket.service.js';

export const createTicket = asyncHandler(async (req, res) => {
  const ticket = await ticketService.createTicket(req.body);
  res.status(201).json(new ApiResponse(201, ticket, "Ticket created successfully"));
});

export const getTickets = asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status,
    priority: req.query.priority,
    breached: req.query.breached,
  };
  
  const tickets = await ticketService.getTickets(filters);
  res.status(200).json(new ApiResponse(200, tickets, "Tickets fetched successfully"));
});

export const updateTicket = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const ticket = await ticketService.updateTicket(id, req.body);
  res.status(200).json(new ApiResponse(200, ticket, "Ticket updated successfully"));
});

export const deleteTicket = asyncHandler(async (req, res) => {
  const { id } = req.params;
  await ticketService.deleteTicket(id);
  res.status(200).json(new ApiResponse(200, {}, "Ticket deleted successfully"));
});

export const getTicketStats = asyncHandler(async (req, res) => {
  const stats = await ticketService.getTicketStats();
  res.status(200).json(new ApiResponse(200, stats, "Ticket stats fetched successfully"));
});
