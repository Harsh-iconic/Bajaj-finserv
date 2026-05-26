import Joi from 'joi';
import { ApiError } from '../utils/ApiError.js';
import { TICKET_PRIORITIES, TICKET_STATUSES } from '../constants/ticket.constants.js';

export const validateCreateTicket = (req, res, next) => {
  const schema = Joi.object({
    subject: Joi.string().required().trim().messages({
      'string.empty': 'Subject is required',
    }),
    description: Joi.string().required().messages({
      'string.empty': 'Description is required',
    }),
    customerEmail: Joi.string().email().required().messages({
      'string.email': 'Please provide a valid email address',
      'string.empty': 'Customer email is required',
    }),
    priority: Joi.string().valid(...Object.values(TICKET_PRIORITIES)).required().messages({
      'any.only': 'Invalid priority provided',
    })
  });

  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const errorMessages = error.details.map(detail => detail.message).join(', ');
    throw new ApiError(400, errorMessages);
  }
  next();
};

export const validateUpdateTicket = (req, res, next) => {
  const schema = Joi.object({
    status: Joi.string().valid(...Object.values(TICKET_STATUSES)),
    // Allowing other fields to be updated if needed, but primarily focusing on status for triage
    subject: Joi.string().trim(),
    description: Joi.string(),
    priority: Joi.string().valid(...Object.values(TICKET_PRIORITIES))
  }).min(1).messages({
    'object.min': 'At least one field must be provided for update'
  });

  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const errorMessages = error.details.map(detail => detail.message).join(', ');
    throw new ApiError(400, errorMessages);
  }
  next();
};
