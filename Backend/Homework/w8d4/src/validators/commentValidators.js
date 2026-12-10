import { textField, mongoId, routeId } from './fields.js';

function content() {
  return textField('content').isLength({ min: 10, max: 1000 }).withMessage('Comment must be 10-1000 characters').escape();
}

export const create = [content(), mongoId('author', 'author'), mongoId('post', 'post')];
export const update = [content()];
export const id = routeId('comment');
