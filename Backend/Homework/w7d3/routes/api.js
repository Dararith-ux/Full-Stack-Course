import express from "express";
const apiRouter = express.Router();

import authorRouter from "./authors.js";
import categoryRouter from "./categories.js";

apiRouter.use("/categories", categoryRouter);
apiRouter.use("/authors", authorRouter);

export default apiRouter;