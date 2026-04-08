import { Router } from 'express';
import { register, login, refresh, logout, getMe } from '../controllers/authController.js';
import protect from '../middlewares/protect.js';

const authRouter = Router();

// TODO: wire up POST /register, /login, /refresh, /logout
authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/refresh', refresh);
authRouter.post('/logout', logout);
// TODO: wire up GET /me with protect middleware
authRouter.get('/me', protect, getMe);

export default authRouter;