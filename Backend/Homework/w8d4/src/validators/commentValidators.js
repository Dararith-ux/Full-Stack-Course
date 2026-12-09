import { body, param } from 'express-validator';

export const create = [
  // TODO 5a: Require content (trim, 10–1000, then escape HTML). Require valid Mongo IDs
  // in both body("post") and body("author").
];

export const id = [
  // TODO 5b: Check the comment ID URL parameter.
];

export const update = [
  // TODO 5c: Require content using the same rules as create. The route already checks the ID first.
];
