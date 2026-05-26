import { Router } from 'express';
import { 
  createTicket, 
  getTickets, 
  updateTicket, 
  deleteTicket, 
  getTicketStats 
} from '../controllers/ticket.controller.js';
import { validateCreateTicket, validateUpdateTicket } from '../validators/ticket.validator.js';

const router = Router();

// Stats route must be before /:id to avoid "stats" being treated as an id
router.route('/stats').get(getTicketStats);

router.route('/')
  .post(validateCreateTicket, createTicket)
  .get(getTickets);

router.route('/:id')
  .patch(validateUpdateTicket, updateTicket)
  .delete(deleteTicket);

export default router;
