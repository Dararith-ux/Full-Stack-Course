import express from "express";
import connectDB from "./src/config/database.js";
import router from "./src/routes/route.js";
const app = express();

connectDB();


app.use(express.json());
app.use("/api", router);



app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});