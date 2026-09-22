import express from "express";
const apiRouter = express.Router();

import authorsRouter from "./authors.js";

apiRouter.use("/authors", authorsRouter);

export default apiRouter;