import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = "mongodb+srv://admin:t4OWjgnOF8QBPouZ@rith-fullstack-db.lys7jbf.mongodb.net/?appName=rith-fullstack-db";
// Replace with your connection string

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
