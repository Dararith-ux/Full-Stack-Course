import { Router } from 'express';
import { handlers } from '../controller/blogController.js';
import { validate } from '../middleware/validation.js';
import * as posts from '../validators/postValidators.js';

const router = Router();
const records = handlers('posts');

router.get('/', posts.list, validate, records.list);
router.post('/', posts.create, validate, records.create);
router.get('/:id', posts.id, validate, records.get);
router.put('/:id', posts.id, posts.update, validate, records.update);
router.delete('/:id', posts.id, validate, records.remove);

export default router;
