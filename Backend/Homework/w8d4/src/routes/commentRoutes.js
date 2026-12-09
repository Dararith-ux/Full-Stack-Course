import { Router } from 'express';
import { preview } from '../controller/previewController.js';
import { validate } from '../middleware/validation.js';
import * as comments from '../validators/commentValidators.js';

const router = Router();

router.post('/', comments.create, validate, preview);
router.get('/:id', comments.id, validate, preview);
router.put('/:id', comments.id, comments.update, validate, preview);
router.delete('/:id', comments.id, validate, preview);

export default router;
