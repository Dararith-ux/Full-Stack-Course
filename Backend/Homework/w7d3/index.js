import express from "express";




const app = express();

const PORT = 3000;
import apiRouter from "./routes/api.js";


app.use(express.json())
app.use("/api", apiRouter);

app.get("/api/health/", (req, res) => {
    console.log("Health check endpoint called");
  res.status(200).json({ status: "Healthy" });
});











app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});