# MongoDB Atlas Quick Note

## 1. Configure Atlas

1. Create a MongoDB Atlas project and cluster.
2. Under **Database Access**, create a database user and save its username and password.
3. Under **Network Access**, allow your current IP address. Avoid opening access to every IP unless you understand the security tradeoff.
4. In the cluster, choose **Connect → Drivers** and copy the Node.js connection string. Replace the username, password, and any placeholder hostname with your actual values.

## 2. Store the connection string

Keep credentials in `.env` (which should not be committed):

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<your-cluster>.mongodb.net/?retryWrites=true&w=majority
```

Install dotenv if it is not already installed:

```bash
npm install dotenv
```

Load the environment variable in your ES module:

```js
import "dotenv/config";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is missing from .env");

const client = new MongoClient(uri);
```

If your password contains special characters, URL-encode them before putting the password in the URI.

## 3. Connect and close

The usual flow is: create the client → connect → choose a database and collection → run operations → close the client in `finally`.

```js
async function main() {
  try {
    await client.connect();
    console.log("Connected to Atlas");

    const db = client.db("library");
    const books = db.collection("books");

    // Run database operations here.
  } catch (error) {
    console.error("MongoDB error:", error);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}

main();
```

Atlas creates the database and collection when the first document is written. A DNS `ENOTFOUND` error commonly means the URI still has a placeholder cluster hostname or a typo.

## 4. Insert data

```js
// One document
const result = await books.insertOne({
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
});
console.log(result.insertedId);

// Multiple documents
const many = await books.insertMany([
  { title: "1984", author: "George Orwell" },
  { title: "Sapiens", author: "Yuval Noah Harari" },
]);
console.log(many.insertedCount);
```

## 5. Read, update, and delete

```js
// Read matching documents
const book = await books.findOne({ title: "1984" });
const allBooks = await books.find({}).toArray();

// Update one matching document
const update = await books.updateOne(
  { title: "1984" },                 // filter
  { $set: { available: 3 } }         // changes
);
console.log(update.modifiedCount);

// Delete one matching document
const deletion = await books.deleteOne({ title: "1984" });
console.log(deletion.deletedCount);
```

Use a filter that identifies the intended document for updates and deletes. An empty filter with `deleteMany({})` removes every document in the collection, so use it only when you intend to clear all data.

## Operation flow summary

1. Copy the real Atlas driver URI and put it in `.env` as `MONGODB_URI`.
2. Ensure the database user and network access rules permit the connection.
3. Load `.env`, create `MongoClient`, and call `await client.connect()`.
4. Select a database with `client.db("library")` and a collection with `.collection("books")`.
5. Use `insertOne`/`insertMany`, `find`/`findOne`, `updateOne`/`updateMany`, or `deleteOne`/`deleteMany`.
6. Close the client in a `finally` block with `await client.close()`.
