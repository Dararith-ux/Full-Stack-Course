import { MongoClient } from "mongodb";

import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Set MONGODB_URI in mongodb-practice/.env");

const client = new MongoClient(uri);

async function crudOperations() {
  try {
    await client.connect();
    console.log("Connected to MongoDB\n");
    
    const database = client.db('shop');
    const products = database.collection('products');
    
    // 1. CREATE - Insert products
    console.log("1. Creating products...");
    const insertResult = await products.insertMany([
      {
        name: "Laptop",
        price: 999,
        category: "electronics",
        stock: 15,
        tags: ["computer", "portable"],
        createdAt: new Date()
      },
      {
        name: "Phone",
        price: 699,
        category: "electronics",
        stock: 25,
        tags: ["mobile", "smartphone"],
        createdAt: new Date()
      },
      {
        name: "Desk",
        price: 299,
        category: "furniture",
        stock: 10,
        tags: ["office", "workspace"],
        createdAt: new Date()
      },
      {
        name: "Chair",
        price: 150,
        category: "furniture",
        stock: 30,
        tags: ["seating", "office"],
        createdAt: new Date()
      }
    ]);
    console.log(`Inserted ${insertResult.insertedCount} products\n`);
    
    // 2. READ - Find all products
    console.log("2. Reading all products...");
    const allProducts = await products.find({}).toArray();
    console.log(`Found ${allProducts.length} products:`);
    allProducts.forEach(p => {
      console.log(`- ${p.name} ($${p.price})`);
    });
    console.log();
    
    // 3. READ - Find with filter
    console.log("3. Finding electronics...");
    const electronics = await products.find({ 
      category: "electronics" 
    }).toArray();
    console.log(`Found ${electronics.length} electronics:`);
    electronics.forEach(p => {
      console.log(`- ${p.name}`);
    });
    console.log();
    
    // 4. READ - Find with price range
    console.log("4. Finding products $200-$800...");
    const midRange = await products.find({
      price: { $gte: 200, $lte: 800 }
    }).toArray();
    console.log(`Found ${midRange.length} products:`);
    midRange.forEach(p => {
      console.log(`- ${p.name} ($${p.price})`);
    });
    console.log();
    
    // 5. UPDATE - Update one product
    console.log("5. Updating laptop price...");
    const updateResult = await products.updateOne(
      { name: "Laptop" },
      { 
        $set: { 
          price: 899,
          onSale: true,
          updatedAt: new Date()
        } 
      }
    );
    console.log(`Modified ${updateResult.modifiedCount} document\n`);
    
    // 6. UPDATE - Update multiple products
    console.log("6. Adding discount to electronics...");
    await products.updateMany(
      { category: "electronics" },
      { $set: { discount: 10 } }
    );
    console.log("Discount added to electronics\n");
    
    // 7. DELETE - Delete one product
    console.log("7. Deleting a product...");
    const deleteResult = await products.deleteOne({ name: "Chair" });
    console.log(`Deleted ${deleteResult.deletedCount} document\n`);
    
    // 8. Final count
    const finalCount = await products.countDocuments();
    console.log(`Final product count: ${finalCount}`);
    
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
  }
}

crudOperations();

async function advancedQueries() {
  try {
    await client.connect();
    
    const database = client.db('shop');
    const products = database.collection('products');
    
    // Query 1: Find products with specific tags
    console.log("1. Products with 'office' tag:");
    const officeProducts = await products.find({
      tags: "office"
    }).toArray();
    console.log(officeProducts.map(p => p.name));
    
    // Query 2: Find products with multiple tags
    console.log("\n2. Products with both 'computer' and 'portable' tags:");
    const laptopLike = await products.find({
      tags: { $all: ["computer", "portable"] }
    }).toArray();
    console.log(laptopLike.map(p => p.name));
    
    // Query 3: Sort by price (descending)
    console.log("\n3. Products sorted by price (highest first):");
    const sortedByPrice = await products
      .find({})
      .sort({ price: -1 })
      .toArray();
    sortedByPrice.forEach(p => {
      console.log(`${p.name}: $${p.price}`);
    });
    
    // Query 4: Limit and skip (pagination)
    console.log("\n4. Second page of products (2 per page):");
    const page2 = await products
      .find({})
      .skip(2)
      .limit(2)
      .toArray();
    page2.forEach(p => console.log(p.name));
    
    // Query 5: Projection (select specific fields)
    console.log("\n5. Product names and prices only:");
    const namePrice = await products
      .find({})
      .project({ name: 1, price: 1, _id: 0 })
      .toArray();
    console.log(namePrice);
    
    // Query 6: Count with filter
    console.log("\n6. Count of products over $500:");
    const expensiveCount = await products.countDocuments({
      price: { $gt: 500 }
    });
    console.log(`Count: ${expensiveCount}`);
    
    // Query 7: Check if field exists
    console.log("\n7. Products with discount:");
    const discounted = await products.find({
      discount: { $exists: true }
    }).toArray();
    console.log(discounted.map(p => `${p.name} (${p.discount}% off)`));
    
    // Query 8: Regex search
    console.log("\n8. Products with 'L' in name:");
    const withL = await products.find({
      name: { $regex: /l/i }
    }).toArray();
    console.log(withL.map(p => p.name));
    
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
  }
}

advancedQueries();