import { body, param, query } from 'express-validator';

export const create = [
  // TODO 3a: Require title (10–200), content (100+), category Mongo ID and 1–10 tags.
  // Trim text before measuring length, then escape HTML. Lowercase each tag
  // and check 2–20 lowercase letters, digits or hyphens. Validate optional excerpt
  // (max 300), featuredImage URL, status (draft/published/archived), featured
  // (boolean, then toBoolean) and publishAt (future ISO date, then toDate).
];

export const id = [
  // TODO 3b: Check the post ID URL parameter with isMongoId().
];

export const update = [
  // TODO 3c: Apply create rules only to supplied fields, including tags and publishAt.
];

export const list = [
  // TODO 3d: Use query() for optional page (integer >= 1), limit (1–100), then toInt().
  // Allow sort by title, createdAt, views or likes, optionally prefixed with a minus.
  // Check status, category ID, tag (trim/lowercase), search (trim, min 2), and featured boolean.
];
