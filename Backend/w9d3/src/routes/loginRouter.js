import { login, refresh } from '../auth/login.js';
import express from 'express';

const loginRouter = express.Router();

loginRouter.post('/', login);
loginRouter.post('/refresh', refresh);

export default loginRouter;
