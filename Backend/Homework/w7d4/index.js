import express from "express";
import logger from './middleware/logger.js'
import adminRouter from './routes/admin.js'
import userRouter from './routes/user.js'
import publicRouter from "./routes/public.js";
import authRouter from "./routes/auth.js";
import createRateLimiter from "./middleware/rateLimit.js";
import { notFound, errorHandler } from './middleware/errorHandler.js';
const app = express();

app.use(express.json());
app.use(logger)
app.use(createRateLimiter({ max: 10, windowMs: 60_000 }))
app.use('/api/auth', authRouter)
app.use('/api/public', publicRouter)
// Refactor: public/user routes live under /api/users, like POST /api/users for registration.
app.use('/api/users', userRouter)
// Refactor: admin-only routes live under /api/admin, like GET /api/admin/users.
app.use('/api/admin', adminRouter)

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
