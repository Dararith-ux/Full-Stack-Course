import express from "express";
import logger from './middleware/logger.js'
import adminRouter from './routes/admin.js'
const app = express();

app.use(express.json());
app.use(logger)
app.use('/api', adminRouter)
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});