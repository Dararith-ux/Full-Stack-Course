import { body, query } from 'express-validator';
import { textField, mongoId, routeId } from './fields.js';

const statuses = ['draft', 'published', 'archived'];
function status(location) {
  return textField('status', true, location).isIn(statuses).withMessage('Status must be one of: draft, published, archived');
}

function featured(location) {
  return location('featured').optional()
    .custom(value => ['boolean', 'string', 'number'].includes(typeof value)).withMessage('Featured must be a boolean').bail()
    .trim().isBoolean().withMessage('Featured must be a boolean').toBoolean();
}

function tag(field, optional, location) {
  return textField(field, optional, location).toLowerCase()
    .isLength({ min: 2, max: 20 }).withMessage('Each tag must be 2-20 characters')
    .matches(/^[a-z0-9-]+$/).withMessage('Tags can only contain lowercase letters, numbers, and hyphens');
}

function fields(optional) {
  const tags = body('tags');
  if (optional) tags.optional();
  return [
    textField('title', optional).isLength({ min: 10, max: 200 }).withMessage('Title must be 10-200 characters').escape(),
    textField('content', optional).isLength({ min: 100 }).withMessage('Content must be at least 100 characters').escape(),
    mongoId('category', 'category', optional),
    tags.isArray({ min: 1, max: 10 }).withMessage('Must provide 1-10 tags'),
    tag('tags.*', false, body), status(body), featured(body),
    textField('excerpt', true).isLength({ max: 300 }).withMessage('Excerpt must not exceed 300 characters').escape(),
    textField('featuredImage', true).isURL().withMessage('Featured image must be a valid URL'),
    textField('publishAt', true).isISO8601({ strict: true }).withMessage('Invalid date format').bail()
      .toDate().custom(date => date > new Date()).withMessage('Publish date must be in the future')
  ];
}

export const create = fields(false);
export const update = fields(true);
export const id = routeId('post');
export const list = [
  textField('page', true, query).isInt({ min: 1 }).withMessage('Page must be a positive integer').toInt(),
  textField('limit', true, query).isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100').toInt(),
  textField('sort', true, query).matches(/^-?(title|createdAt|views|likes)$/).withMessage('Invalid sort field'),
  status(query), mongoId('category', 'category', true, query), tag('tag', true, query),
  textField('search', true, query).isLength({ min: 2 }).withMessage('Search query must be at least 2 characters').escape(),
  featured(query)
];
