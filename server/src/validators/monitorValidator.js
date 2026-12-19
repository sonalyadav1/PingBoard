const { body } = require('express-validator');

const monitorRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('url')
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('URL must be valid and start with http:// or https://'),
  body('intervalMinutes')
    .optional()
    .isInt({ min: 1, max: 1440 })
    .withMessage('Interval must be a whole number between 1 and 1440'),
  body('expectedStatus')
    .optional()
    .isInt({ min: 100, max: 599 })
    .withMessage('Expected status must be between 100 and 599'),
];

module.exports = { monitorRules };