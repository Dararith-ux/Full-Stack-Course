import { Router } from 'express';
import { preview } from '../controller/previewController.js';
import { validate } from '../middleware/validation.js';
import * as categories from '../validators/categoryValidators.js';

const router = Router();

router.post('/', categories.create, validate, preview);
router.get('/:id', categories.id, validate, preview);
router.put('/:id', categories.id, categories.update, validate, preview);
router.delete('/:id', categories.id, validate, preview);

export default router;
