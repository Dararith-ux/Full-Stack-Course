import { categories } from '../fixtures.js';
import { textField, routeId } from './fields.js';

function fields(optional) {
  return [
    textField('name', optional).isLength({ min: 2, max: 50 }).withMessage('Category name must be 2-50 characters').escape(),
    textField('slug', optional).isLength({ min: 2, max: 50 }).withMessage('Slug must be 2-50 characters')
      .matches(/^[a-z0-9-]+$/).withMessage('Slug can only contain lowercase letters, numbers, and hyphens')
      .custom((slug, { req }) => !categories.some(category => category.slug === slug && category.id !== req.params.id))
      .withMessage('Slug already exists'),
    textField('description', true).isLength({ max: 500 }).withMessage('Description must not exceed 500 characters').escape(),
    textField('color', true).matches(/^#[a-f\d]{6}$/i).withMessage('Color must be a valid hex color code')
  ];
}

export const create = fields(false);
export const update = fields(true);
export const id = routeId('category');
