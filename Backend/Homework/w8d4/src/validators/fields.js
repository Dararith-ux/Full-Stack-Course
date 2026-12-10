import { body, param } from 'express-validator';

export function textField(field, optional = false, location = body) {
  const chain = location(field);
  if (optional) chain.optional();
  return chain.isString().withMessage(`${field} must be a string`).bail().trim();
}

export function mongoId(field, label, optional = false, location = body) {
  return textField(field, optional, location).isMongoId().withMessage(`Invalid ${label} ID`).toLowerCase();
}

export function routeId(label) {
  return mongoId('id', label, false, param);
}
