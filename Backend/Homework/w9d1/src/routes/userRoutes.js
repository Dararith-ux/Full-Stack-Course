import { Router } from 'express';
import { handlers } from '../controller/blogController.js';
import { validate } from '../middleware/validation.js';
import * as users from '../validators/userValidators.js';

const router = Router();
const records = handlers('users');

router.post('/register', users.register, validate, records.create);
router.post('/login', users.login, validate, records.login);
router.put('/:id', users.id, users.update, validate, records.update);

export default router;
