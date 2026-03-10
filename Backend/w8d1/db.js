import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();

const uri = process.env.MONGO_ATLAS;

if (!uri) {
  throw new Error("Missing MONGO_ATLAS in .env");
}

export const client = new MongoClient(uri);

export async function connect() {
  await client.connect();
  console.log("Connected to MongoDB");
}
