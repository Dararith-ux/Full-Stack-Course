// Authors
let authors = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        bio: "Tech writer and developer",
        createdAt: "2024-01-15T10:00:00Z"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        bio: "Software engineer and blogger",
        createdAt: "2024-01-16T09:30:00Z"
    },
    {
        id: 3,
        name: "Alex Johnson",
        email: "alex@example.com",
        bio: "Full-stack developer",
        createdAt: "2024-01-18T11:00:00Z"
    },
    {
        id: 4,
        name: "Emily Brown",
        email: "emily@example.com",
        bio: "UX designer and writer",
        createdAt: "2024-01-20T08:45:00Z"
    },
    {
        id: 5,
        name: "Michael Wilson",
        email: "michael@example.com",
        bio: "Backend developer",
        createdAt: "2024-01-22T13:20:00Z"
    }
]

// Categories
let categories = [
    {
        id: 1,
        name: "Technology",
        slug: "technology",
        description: "Tech-related posts"
    },
    {
        id: 2,
        name: "Programming",
        slug: "programming",
        description: "Programming tutorials and guides"
    },
    {
        id: 3,
        name: "JavaScript",
        slug: "javascript",
        description: "JavaScript development"
    },
    {
        id: 4,
        name: "Web Development",
        slug: "web-development",
        description: "Frontend and backend web development"
    },
    {
        id: 5,
        name: "Database",
        slug: "database",
        description: "Database design and management"
    }
]

// Posts
let posts = [
    {
        id: 1,
        title: "Getting Started with Express",
        slug: "getting-started-express",
        content: "Express is a minimal web framework for Node.js...",
        authorId: 1,
        categoryId: 1,
        published: true,
        createdAt: "2024-01-20T14:30:00Z",
        updatedAt: "2024-01-20T14:30:00Z"
    },
    {
        id: 2,
        title: "Understanding JavaScript Promises",
        slug: "understanding-javascript-promises",
        content: "Promises are used to handle asynchronous operations...",
        authorId: 2,
        categoryId: 3,
        published: true,
        createdAt: "2024-01-22T10:15:00Z",
        updatedAt: "2024-01-22T10:15:00Z"
    },
    {
        id: 3,
        title: "REST API Best Practices",
        slug: "rest-api-best-practices",
        content: "A well-designed REST API should be simple and consistent...",
        authorId: 3,
        categoryId: 4,
        published: true,
        createdAt: "2024-01-25T12:00:00Z",
        updatedAt: "2024-01-25T12:00:00Z"
    },
    {
        id: 4,
        title: "Introduction to SQL",
        slug: "introduction-to-sql",
        content: "SQL allows developers to interact with relational databases...",
        authorId: 4,
        categoryId: 5,
        published: true,
        createdAt: "2024-01-27T09:00:00Z",
        updatedAt: "2024-01-27T09:00:00Z"
    },
    {
        id: 5,
        title: "Node.js for Beginners",
        slug: "nodejs-for-beginners",
        content: "Node.js allows JavaScript to run outside the browser...",
        authorId: 5,
        categoryId: 2,
        published: true,
        createdAt: "2024-01-29T15:30:00Z",
        updatedAt: "2024-01-29T15:30:00Z"
    },
    {
        id: 6,
        title: "Building Your First Web App",
        slug: "building-first-web-app",
        content: "Learn the fundamentals of building a modern web application...",
        authorId: 1,
        categoryId: 4,
        published: true,
        createdAt: "2024-02-01T11:00:00Z",
        updatedAt: "2024-02-01T11:00:00Z"
    },
    {
        id: 7,
        title: "JavaScript Array Methods",
        slug: "javascript-array-methods",
        content: "Explore useful JavaScript methods such as map, filter, and reduce...",
        authorId: 2,
        categoryId: 3,
        published: true,
        createdAt: "2024-02-03T08:30:00Z",
        updatedAt: "2024-02-03T08:30:00Z"
    },
    {
        id: 8,
        title: "Database Normalization Explained",
        slug: "database-normalization",
        content: "Database normalization helps reduce data duplication...",
        authorId: 3,
        categoryId: 5,
        published: true,
        createdAt: "2024-02-05T14:00:00Z",
        updatedAt: "2024-02-05T14:00:00Z"
    },
    {
        id: 9,
        title: "Understanding HTTP",
        slug: "understanding-http",
        content: "HTTP is the foundation of communication between clients and servers...",
        authorId: 4,
        categoryId: 1,
        published: true,
        createdAt: "2024-02-07T10:45:00Z",
        updatedAt: "2024-02-07T10:45:00Z"
    },
    {
        id: 10,
        title: "Async Await in JavaScript",
        slug: "async-await-javascript",
        content: "Async and await make asynchronous JavaScript easier to read...",
        authorId: 5,
        categoryId: 3,
        published: true,
        createdAt: "2024-02-09T16:20:00Z",
        updatedAt: "2024-02-09T16:20:00Z"
    },
    {
        id: 11,
        title: "Git for Developers",
        slug: "git-for-developers",
        content: "Git is an essential version control system for developers...",
        authorId: 1,
        categoryId: 2,
        published: true,
        createdAt: "2024-02-11T09:15:00Z",
        updatedAt: "2024-02-11T09:15:00Z"
    },
    {
        id: 12,
        title: "Introduction to MongoDB",
        slug: "introduction-to-mongodb",
        content: "MongoDB is a popular NoSQL database designed for flexibility...",
        authorId: 2,
        categoryId: 5,
        published: true,
        createdAt: "2024-02-13T13:40:00Z",
        updatedAt: "2024-02-13T13:40:00Z"
    },
    {
        id: 13,
        title: "CSS Grid Layout",
        slug: "css-grid-layout",
        content: "CSS Grid provides a powerful system for creating web layouts...",
        authorId: 3,
        categoryId: 4,
        published: true,
        createdAt: "2024-02-15T11:30:00Z",
        updatedAt: "2024-02-15T11:30:00Z"
    },
    {
        id: 14,
        title: "What Is TypeScript?",
        slug: "what-is-typescript",
        content: "TypeScript adds static typing and other features to JavaScript...",
        authorId: 4,
        categoryId: 2,
        published: true,
        createdAt: "2024-02-17T10:00:00Z",
        updatedAt: "2024-02-17T10:00:00Z"
    },
    {
        id: 15,
        title: "API Authentication Basics",
        slug: "api-authentication-basics",
        content: "Authentication is an important part of securing APIs...",
        authorId: 5,
        categoryId: 1,
        published: true,
        createdAt: "2024-02-19T15:10:00Z",
        updatedAt: "2024-02-19T15:10:00Z"
    },
    {
        id: 16,
        title: "Error Handling in Express",
        slug: "error-handling-express",
        content: "Learn how to handle errors properly in Express applications...",
        authorId: 1,
        categoryId: 1,
        published: false,
        createdAt: "2024-02-21T12:30:00Z",
        updatedAt: "2024-02-21T12:30:00Z"
    },
    {
        id: 17,
        title: "Functional Programming Concepts",
        slug: "functional-programming-concepts",
        content: "Functional programming focuses on functions and immutable data...",
        authorId: 2,
        categoryId: 2,
        published: true,
        createdAt: "2024-02-23T09:45:00Z",
        updatedAt: "2024-02-23T09:45:00Z"
    },
    {
        id: 18,
        title: "Responsive Web Design",
        slug: "responsive-web-design",
        content: "Responsive design allows websites to work across different screen sizes...",
        authorId: 3,
        categoryId: 4,
        published: true,
        createdAt: "2024-02-25T14:15:00Z",
        updatedAt: "2024-02-25T14:15:00Z"
    },
    {
        id: 19,
        title: "Indexes in SQL Databases",
        slug: "indexes-sql-databases",
        content: "Database indexes can significantly improve query performance...",
        authorId: 4,
        categoryId: 5,
        published: false,
        createdAt: "2024-02-27T11:20:00Z",
        updatedAt: "2024-02-27T11:20:00Z"
    },
    {
        id: 20,
        title: "Deploying a Node.js Application",
        slug: "deploying-nodejs-application",
        content: "Learn the basic steps for deploying a Node.js application...",
        authorId: 5,
        categoryId: 1,
        published: true,
        createdAt: "2024-02-29T16:00:00Z",
        updatedAt: "2024-02-29T16:00:00Z"
    }
]

export { authors, categories, posts };