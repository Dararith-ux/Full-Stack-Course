import express from 'express';
const app = express();
app.use(express.json());
const PORT = 3000;



app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to My First API',
        version: '1.0.0',
        endpoints: {
            home: '/',
            about: '/about',
            users: '/api/users',
            health: '/api/health'
        }
    });
});
app.get('/about', (req, res) => {
    res.json({
        name: 'My First API',
        description: 'A simple Express.js REST API',
        author: 'Dararith-api'
    });
});

app.get('/api/health', (req, res) => {
    res.json({
        status: "Healthy",
        uptime: process.uptime(),
        localTime: new Date().toISOString()
    })
})


// Ex2


// Sample data (in-memory, temporary)
const posts = [
    { id: 1, title: 'First Post', content: 'Chipbong love ML BB', author: 'Chips' },
    { id: 2, title: 'Second Post', content: 'Learning Express', author: 'Jane' }
];

// Get all posts
// Get all posts
app.get('/api/posts', (req, res) => {
    res.json({ success: true, count: posts.length, data: posts });
});

// Search posts by author (query parameter) ✅ place BEFORE :id
app.get('/api/posts/search', (req, res) => {
    const { author } = req.query;
    if (!author) {
        return res.status(400).json({ success: false, error: 'Author query parameter is required' });
    }
    const results = posts.filter(p =>
        p.author.toLowerCase().includes(author.toLowerCase())
    );
    res.json({ success: true, count: results.length, data: results });
});

// Get single post by ID
app.get('/api/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (!post) return res.status(404).json({ success: false, error: 'Post not found' });
    res.json({ success: true, data: post });
});



// ex3

// POST route (create new post)
app.post('/api/posts', (req, res) => {
    const { title, content, author } = req.body;

    // Validation
    if (!title || !content || !author) {
        return res.status(400).json({
            success: false,
            error: 'Please provide title, content, and author'
        });
    }

    const newPost = {
        id: posts.length + 1,
        title,
        content,
        author,
        createdAt: new Date().toISOString()
    };

    posts.push(newPost);

    res.status(201).json({
        success: true,
        message: 'Post created successfully',
        data: newPost
    });
});

// Request info route (shows request details)
app.get('/api/request-info', (req, res) => {
    res.json({
        method: req.method,
        url: req.url,
        headers: req.headers,
        query: req.query,
        params: req.params,
        ip: req.ip
    });
});

app.post("/api/debug-body", (req, res) => {
  res.json({ body: req.body, headers: req.headers });
});

// Error Handler
// 404 handler (must be after all routes)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

