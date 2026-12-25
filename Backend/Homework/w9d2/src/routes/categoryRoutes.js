import { Router } from 'express';
import { handlers } from '../controller/blogController.js';
import { validate } from '../middleware/validation.js';
import * as categories from '../validators/categoryValidators.js';

const router = Router();
const records = handlers('categories');

router.post('/', categories.create, validate, records.create);
router.get('/:id', categories.id, validate, records.get);
router.put('/:id', categories.id, categories.update, validate, records.update);
router.delete('/:id', categories.id, validate, records.remove);

export default router;
