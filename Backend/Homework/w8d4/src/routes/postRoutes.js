import { Router } from 'express';
import { preview } from '../controller/previewController.js';
import { validate } from '../middleware/validation.js';
import * as posts from '../validators/postValidators.js';

const router = Router();

router.get('/', posts.list, validate, preview);
router.post('/', posts.create, validate, preview);
router.get('/:id', posts.id, validate, preview);
router.put('/:id', posts.id, posts.update, validate, preview);
router.delete('/:id', posts.id, validate, preview);

export default router;
