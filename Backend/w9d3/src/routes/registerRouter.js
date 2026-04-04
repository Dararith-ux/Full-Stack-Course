import {register} from '../auth/register.js';
import express from 'express';

const registerRouter = express.Router();

registerRouter.post('/', register);

export default registerRouter;