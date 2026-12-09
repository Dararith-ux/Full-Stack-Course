import { validationResult } from 'express-validator';

export const validate = (req, res, next) => {
  // TODO 1: Read validationResult(req). If it contains errors, return HTTP 400
  // with { success: false, errors: [...] }. Map each error to
  // { field: error.path, message: error.msg }. Keep every error per field.
  next();
};
