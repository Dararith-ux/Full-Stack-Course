import { Router } from 'express';
import { preview } from '../controller/previewController.js';
import { validate } from '../middleware/validation.js';
import * as users from '../validators/userValidators.js';

const router = Router();

router.post('/register', users.register, validate, preview);
router.post('/login', users.login, validate, preview);
router.put('/:id', users.id, users.update, validate, preview);

export default router;
