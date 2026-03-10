import express from "express";
import { connect, client } from "./db.js";

await connect().catch((error) => {
  console.error("Database connection failed:", error.message);
  process.exit(1);
});

const app = express();
const PORT = process.env.PORT || 3000;

const db = client.db("postman_test_db");
const usersCollection = db.collection("customers");

app.use(express.json());

app.get("/api/users", async (req, res) => {
  try {
    const users = await usersCollection.find({}).toArray();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users", error: error.message });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "name and email are required" });
    }

    const result = await usersCollection.insertOne({ name, email, createdAt: new Date() });

    res.status(201).json({
      message: "User created successfully",
      insertedId: result.insertedId,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create user", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
