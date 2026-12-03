import { MongoClient } from "mongodb";

import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Set MONGODB_URI in mongodb-practice/.env");

const client = new MongoClient(uri);

async function testConnection() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas!");
    
    // List databases
    const databasesList = await client.db().admin().listDatabases();
    console.log("\nDatabases:");
    databasesList.databases.forEach(db => {
      console.log(` - ${db.name}`);
    });
    
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
  } finally {
    await client.close();
  }
}

testConnection();
