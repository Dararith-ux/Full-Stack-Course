import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();
// Replace with your connection string
const uri = process.env.CONNECTION_STRING;

const client = new MongoClient(uri);

async function runLibraryOperations() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");
    
    const database = client.db('library');
    const books = database.collection('books');
    const members = database.collection('members');
    const borrowings = database.collection('borrowings');
    
    console.log("Database: library\n");
    
    // === 1. DROP EXISTING DATA (for clean start) ===
    await books.deleteMany({});
    await members.deleteMany({});
    await borrowings.deleteMany({});
    
    // === 2. INSERT BOOKS ===
    console.log("--- Creating Collections and Inserting Data ---");
    const booksData = [
      {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        isbn: "978-0-7432-7356-5",
        category: "Fiction",
        publishedYear: 1925,
        copies: 3,
        available: 3,
        createdAt: new Date()
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        isbn: "978-0-06-112008-4",
        category: "Fiction",
        publishedYear: 1960,
        copies: 4,
        available: 3,
        createdAt: new Date()
      },
      {
        title: "1984",
        author: "George Orwell",
        isbn: "978-0-452-28423-4",
        category: "Fiction",
        publishedYear: 1949,
        copies: 5,
        available: 4,
        createdAt: new Date()
      },
      {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        isbn: "978-0-14-143951-8",
        category: "Fiction",
        publishedYear: 1813,
        copies: 2,
        available: 2,
        createdAt: new Date()
      },
      {
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        isbn: "978-0-316-76948-0",
        category: "Fiction",
        publishedYear: 1951,
        copies: 3,
        available: 3,
        createdAt: new Date()
      },
      {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        isbn: "978-0-06-231609-7",
        category: "Non-Fiction",
        publishedYear: 2011,
        copies: 4,
        available: 4,
        createdAt: new Date()
      },
      {
        title: "Educated",
        author: "Tara Westover",
        isbn: "978-0-399-59050-4",
        category: "Non-Fiction",
        publishedYear: 2018,
        copies: 2,
        available: 1,
        createdAt: new Date()
      },
      {
        title: "Becoming",
        author: "Michelle Obama",
        isbn: "978-1-524-76313-8",
        category: "Non-Fiction",
        publishedYear: 2018,
        copies: 3,
        available: 3,
        createdAt: new Date()
      },
      {
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        isbn: "978-0-553-38016-3",
        category: "Science",
        publishedYear: 1988,
        copies: 2,
        available: 2,
        createdAt: new Date()
      },
      {
        title: "The Selfish Gene",
        author: "Richard Dawkins",
        isbn: "978-0-19-929115-1",
        category: "Science",
        publishedYear: 1976,
        copies: 2,
        available: 2,
        createdAt: new Date()
      }
    ];
    
    const booksResult = await books.insertMany(booksData);
    console.log(`✓ Inserted ${booksResult.insertedCount} books`);
    
    // === 3. INSERT MEMBERS ===
    const membersData = [
      {
        name: "John Doe",
        email: "john@example.com",
        membershipId: "LIB001",
        joinDate: new Date("2024-01-15"),
        phone: "+855-12-345-678",
        address: "Phnom Penh, Cambodia"
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        membershipId: "LIB002",
        joinDate: new Date("2024-01-20"),
        phone: "+855-12-345-679",
        address: "Siem Reap, Cambodia"
      },
      {
        name: "Bob Wilson",
        email: "bob@example.com",
        membershipId: "LIB003",
        joinDate: new Date("2024-02-01"),
        phone: "+855-12-345-680",
        address: "Phnom Penh, Cambodia"
      },
      {
        name: "Alice Brown",
        email: "alice@example.com",
        membershipId: "LIB004",
        joinDate: new Date("2024-02-05"),
        phone: "+855-12-345-681",
        address: "Battambang, Cambodia"
      },
      {
        name: "Charlie Davis",
        email: "charlie@example.com",
        membershipId: "LIB005",
        joinDate: new Date("2024-02-10"),
        phone: "+855-12-345-682",
        address: "Phnom Penh, Cambodia"
      }
    ];
    
    const membersResult = await members.insertMany(membersData);
    console.log(`✓ Inserted ${membersResult.insertedCount} members`);
    
    // === 4. INSERT BORROWINGS ===
    // Get some book and member IDs
    const mockingbirdBook = await books.findOne({ title: "To Kill a Mockingbird" });
    const educatedBook = await books.findOne({ title: "Educated" });
    const john = await members.findOne({ name: "John Doe" });
    const jane = await members.findOne({ name: "Jane Smith" });
    const bob = await members.findOne({ name: "Bob Wilson" });
    
    const borrowingsData = [
      {
        memberId: john._id,
        bookId: mockingbirdBook._id,
        borrowDate: new Date("2024-02-15"),
        dueDate: new Date("2024-03-01"),
        returnDate: null,
        status: "borrowed"
      },
      {
        memberId: jane._id,
        bookId: educatedBook._id,
        borrowDate: new Date("2024-02-10"),
        dueDate: new Date("2024-02-24"),
        returnDate: null,
        status: "borrowed"
      },
      {
        memberId: bob._id,
        bookId: mockingbirdBook._id,
        borrowDate: new Date("2024-01-20"),
        dueDate: new Date("2024-02-03"),  // Overdue!
        returnDate: new Date("2024-02-10"),
        status: "returned"
      }
    ];
    
    const borrowingsResult = await borrowings.insertMany(borrowingsData);
    console.log(`✓ Inserted ${borrowingsResult.insertedCount} borrowing records\n`);
    
    // === 5. READ OPERATIONS ===
    console.log("--- Reading Data ---");
    
    // All books
    const allBooks = await books.find({}).toArray();
    console.log(`📚 All Books (${allBooks.length} total):`);
    allBooks.forEach((book, index) => {
      console.log(`${index + 1}. ${book.title} by ${book.author}`);
    });
    console.log();
    
    // Fiction books
    const fictionBooks = await books.find({ category: "Fiction" }).toArray();
    console.log(`📚 Fiction Books (${fictionBooks.length} total):`);
    fictionBooks.forEach(book => {
      console.log(`- ${book.title}`);
    });
    console.log();
    
    // Available books (available > 0)
    const availableBooks = await books.find({ available: { $gt: 0 } }).toArray();
    console.log(`📚 Available Books (${availableBooks.length} total):`);
    availableBooks.forEach(book => {
      console.log(`- ${book.title} (${book.available}/${book.copies} available)`);
    });
    console.log();
    
    // All members
    const allMembers = await members.find({}).toArray();
    console.log(`👤 All Members (${allMembers.length} total):`);
    allMembers.forEach(member => {
      console.log(`- ${member.name} (${member.membershipId})`);
    });
    console.log();
    
    // === 6. UPDATE OPERATIONS ===
    console.log("--- Updating Data ---");
    
    // Update a book
    const book1984 = await books.findOne({ title: "1984" });
    await books.updateOne(
      { _id: book1984._id },
      { 
        $set: { 
          available: book1984.available - 1,
          updatedAt: new Date()
        } 
      }
    );
    console.log(`✓ Updated book: 1984 - marked as borrowed`);
    
    // Add copies to a book
    await books.updateOne(
      { title: "The Great Gatsby" },
      { 
        $inc: { copies: 5, available: 5 },
        $set: { updatedAt: new Date() }
      }
    );
    console.log(`✓ Added 5 copies to: The Great Gatsby\n`);
    
    // === 7. ADVANCED QUERIES ===
    console.log("--- Advanced Queries ---");
    
    // Count books by category
    const categories = await books.distinct("category");
    console.log("📊 Books by Category:");
    for (const category of categories) {
      const count = await books.countDocuments({ category });
      console.log(`- ${category}: ${count} books`);
    }
    console.log();
    
    // Search books by title (case-insensitive)
    const searchResults = await books.find({
      title: { $regex: /the/i }
    }).toArray();
    console.log(`🔍 Books with 'the' in title (${searchResults.length} found):`);
    searchResults.forEach(book => {
      console.log(`- ${book.title}`);
    });
    console.log();
    
    // Find overdue borrowings
    const today = new Date();
    const overdueBorrowings = await borrowings.find({
      status: "borrowed",
      dueDate: { $lt: today }
    }).toArray();
    console.log(`⏰ Overdue Borrowings (${overdueBorrowings.length} found):`);
    for (const borrowing of overdueBorrowings) {
      const book = await books.findOne({ _id: borrowing.bookId });
      const member = await members.findOne({ _id: borrowing.memberId });
      console.log(`- ${member.name} borrowed "${book.title}" (due: ${borrowing.dueDate.toDateString()})`);
    }
    console.log();
    
    // Sort books by published year (oldest first)
    const oldestBooks = await books.find({})
      .sort({ publishedYear: 1 })
      .limit(3)
      .toArray();
    console.log("📜 3 Oldest Books:");
    oldestBooks.forEach(book => {
      console.log(`- ${book.title} (${book.publishedYear})`);
    });
    console.log();
    
    // === 8. DELETE OPERATION ===
    console.log("--- Deleting Data ---");
    
    // Delete returned borrowing
    const deleteResult = await borrowings.deleteOne({ status: "returned" });
    console.log(`✓ Deleted ${deleteResult.deletedCount} borrowing record\n`);
    
    // === 9. FINAL STATISTICS ===
    console.log("--- Final Statistics ---");
    const totalBooks = await books.countDocuments();
    const totalMembers = await members.countDocuments();
    const activeBorrowings = await borrowings.countDocuments({ status: "borrowed" });
    
    console.log(`📊 Final Statistics:`);
    console.log(`- Total Books: ${totalBooks}`);
    console.log(`- Total Members: ${totalMembers}`);
    console.log(`- Active Borrowings: ${activeBorrowings}`);
    
  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
    console.log("\n✅ Connection closed");
  }
}

runLibraryOperations();