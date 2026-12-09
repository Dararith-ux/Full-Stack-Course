import { body, param } from 'express-validator';

export const create = [
  // TODO 4a: Require name and slug (trim, 2–50). Allow lowercase letters, digits and hyphens in slug.
  // Check slug uniqueness against categories in fixtures.js. Trim and escape text fields.
  // Validate optional description (max 500) and color (# plus six hex digits).
];

export const id = [
  // TODO 4b: Check the category ID URL parameter.
];

export const update = [
  // TODO 4c: Apply create rules only to supplied fields. Exclude the current ID in the slug lookup.
];
