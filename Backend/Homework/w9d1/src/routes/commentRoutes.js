import { Router } from 'express';
import { handlers } from '../controller/blogController.js';
import { validate } from '../middleware/validation.js';
import * as comments from '../validators/commentValidators.js';

const router = Router();
const records = handlers('comments');

router.post('/', comments.create, validate, records.create);
router.get('/:id', comments.id, validate, records.get);
router.put('/:id', comments.id, comments.update, validate, records.update);
router.delete('/:id', comments.id, validate, records.remove);

export default router;
