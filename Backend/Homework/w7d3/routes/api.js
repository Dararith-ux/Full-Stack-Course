import express from "express";
const apiRouter = express.Router();

import authorRouter from "./authors.js";
import categoryRouter from "./categories.js";
import postRouter from "./posts.js";

apiRouter.use("/posts", postRouter);
apiRouter.use("/categories", categoryRouter);
apiRouter.use("/authors", authorRouter);

export default apiRouter;