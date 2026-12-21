import { body } from 'express-validator';
import { textField, routeId } from './fields.js';

function name(optional) {
  return textField('name', optional)
    .isLength({ min: 3 }).withMessage('Name must be at least 3 characters')
    .isLength({ max: 50 }).withMessage('Name must not exceed 50 characters')
    .matches(/^[a-zA-Z ]+$/).withMessage('Name can only contain letters and spaces');
}

function email(optional) {
  return textField('email', optional).isEmail().withMessage('Invalid email address').bail().normalizeEmail();
}


const bio = () => textField('bio', true).isLength({ max: 500 }).withMessage('Bio must not exceed 500 characters').escape();

export const register = [
  name(false), email(false),
  body('password').isString().withMessage('Password is required').bail()
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/^(?=[\s\S]*[a-z])(?=[\s\S]*[A-Z])(?=[\s\S]*\d)(?=[\s\S]*[^\w\s]|[\s\S]*_)/)
    .withMessage('Password must contain uppercase, lowercase, number, and special character'),
  body('confirmPassword').custom((value, { req }) => typeof value === 'string' && value === req.body.password)
    .withMessage('Passwords do not match'),
  bio()
];

export const login = [
  email(false),
  body('password').isString().bail().notEmpty().withMessage('Password is required')
];

export const id = routeId('user');
export const update = [
  name(true), email(true), bio(),
  textField('avatar', true).isURL().withMessage('Avatar must be a valid URL')
];
