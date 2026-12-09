import { body, param } from 'express-validator';

export const register = [
  // TODO 2a: Require a name (trim, 3–50 letters/spaces), normalize and validate email.
  // Reject an existing email using users in fixtures.js. Require 8+ password characters
  // and uppercase, lowercase, digit and symbol. Check confirmPassword matches exactly.
  // Keep passwords as typed. Trim and escape optional bio (max 500).
];

export const login = [
  // TODO 2b: Validate normalized email and require a nonempty password.
];

export const id = [
  // TODO 2c: Check param("id") with isMongoId().
];

export const update = [
  // TODO 2d: Make name, email, bio and avatar URL optional. Reuse registration field rules.
  // Exclude req.params.id when checking email uniqueness.
];
