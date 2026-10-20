# Week 7 Day 4 - Homework Assignment

## Middleware System for API

---

## 📋 Problem

Build a **middleware system** for an API that includes logging, authentication, authorization, validation, rate limiting, and comprehensive error handling.

**Requirements:**

Your API must include:

1. **Project Structure**
   ```
   api-middleware/
   ├── middleware/
   │   ├── logger.js
   │   ├── auth.js
   │   ├── validate.js
   │   ├── errorHandler.js
   │   └── rateLimit.js
   ├── routes/
   │   ├── public.js
   │   ├── users.js
   │   └── admin.js
   ├── server.js
   └── package.json
   ```

2. **Logger Middleware** (`middleware/logger.js`)
   - Log all incoming requests with timestamp
   - Log request method, URL, headers, body
   - Log response status code and duration
   - Use different colors/formats for different status codes

3. **Authentication Middleware** (`middleware/auth.js`)
   - Extract token from Authorization header
   - Verify token validity
   - Attach user object to request
   - Return 401 if no token or invalid token

4. **Authorization Middleware** (`middleware/auth.js`)
   - Check user role/permissions
   - Support multiple roles (admin, moderator, user)
   - Return 403 if insufficient permissions

5. **Validation Middleware** (`middleware/validate.js`)
   - Validate request body fields
   - Support required, type, min/max length, custom rules
   - Return 400 with detailed error messages

6. **Rate Limiting Middleware** (`middleware/rateLimit.js`)
   - Limit requests per IP address
   - Use sliding window (e.g., 10 requests per minute)
   - Return 429 when limit exceeded
   - Include reset time in response

7. **Error Handler Middleware** (`middleware/errorHandler.js`)
   - Catch all errors
   - Custom AppError class for operational errors
   - Different responses for development vs production
   - Log errors with stack traces

8. **Routes** with appropriate middleware:
   - **Public routes** (`/api/public/*`) - No auth required, logger only
   - **User routes** (`/api/users/*`) - Auth required
   - **Admin routes** (`/api/admin/*`) - Auth + admin role required

9. **Test Endpoints**:
   - `POST /api/auth/login` - Login to get token
   - `GET /api/public/info` - Public information
   - `GET /api/users/profile` - User profile (auth required)
   - `POST /api/users` - Create user (validation)
   - `GET /api/admin/users` - List all users (admin only)
   - `DELETE /api/admin/users/:id` - Delete user (admin only)

**Save as**: `api-middleware/` folder

---

## 🎯 End Result

Your API should handle:

```bash
# Public route - works without auth
GET /api/public/info
→ 200 OK

# User profile without auth
GET /api/users/profile
→ 401 Unauthorized: "No token provided"

# Login to get token
POST /api/auth/login
Body: { "email": "user@example.com", "password": "password123" }
→ 200 OK: { "token": "user-token-123", "user": {...} }

# User profile with auth
GET /api/users/profile
Headers: Authorization: Bearer user-token-123
→ 200 OK: { "user": {...} }

# Admin route with user token
GET /api/admin/users
Headers: Authorization: Bearer user-token-123
→ 403 Forbidden: "Insufficient permissions"

# Admin route with admin token
GET /api/admin/users
Headers: Authorization: Bearer admin-token-456
→ 200 OK: { "users": [...] }

# Invalid data validation
POST /api/users
Body: { "name": "A", "email": "invalid" }
→ 400 Bad Request: { "errors": ["name must be at least 2 characters", "email must be valid"] }

# Rate limiting (after 10 requests)
GET /api/public/info (11th request within 1 minute)
→ 429 Too Many Requests: { "error": "Rate limit exceeded", "resetTime": "..." }

# 404 for non-existent routes
GET /api/nonexistent
→ 404 Not Found: "Cannot find /api/nonexistent"
```

---

## 💡 Hints

### Getting Started

```bash
mkdir api-middleware
cd api-middleware
npm init -y
npm install express
mkdir middleware routes
```

### middleware/logger.js Template

```javascript
const logger = (req, res, next) => {
  const start = Date.now();
  const timestamp = new Date().toISOString();
  
  // Log request
  console.log(`\n${'='.repeat(50)}`);
  console.log(`[${timestamp}] → ${req.method} ${req.url}`);
  console.log('IP:', req.ip);
  
  if (req.headers.authorization) {
    console.log('Auth:', req.headers.authorization.substring(0, 20) + '...');
  }
  
  if (Object.keys(req.body).length > 0) {
    console.log('Body:', JSON.stringify(req.body, null, 2));
  }
  
  // Capture response
  res.on('finish', () => {
    const duration = Date.now() - start;
    const statusColor = res.statusCode < 400 ? '\x1b[32m' : '\x1b[31m';
    const reset = '\x1b[0m';
    
    console.log(`← ${statusColor}${res.statusCode}${reset} (${duration}ms)`);
    console.log(`${'='.repeat(50)}`);
  });
  
  next();
};

module.exports = logger;
```

### middleware/auth.js Template

```javascript
// Mock users database
const users = [
  { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin', token: 'admin-token-456' },
  { id: 2, name: 'Regular User', email: 'user@example.com', role: 'user', token: 'user-token-123' },
  { id: 3, name: 'Moderator', email: 'mod@example.com', role: 'moderator', token: 'mod-token-789' }
];

// Authentication middleware
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'No token provided'
    });
  }
  
  const token = authHeader.replace('Bearer ', '');
  const user = users.find(u => u.token === token);
  
  if (!user) {
    return res.status(401).json({
      error: 'Invalid token'
    });
  }
  
  // Attach user to request
  req.user = user;
  next();
};

// Authorization middleware (factory)
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        error: 'Not authenticated'
      });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Insufficient permissions',
        required: roles,
        current: req.user.role
      });
    }
    
    next();
  };
};

module.exports = { authenticate, authorize, users };
```

### middleware/validate.js Template

```javascript
const validate = (schema) => {
  return (req, res, next) => {
    const errors = [];
    
    for (const field in schema) {
      const rules = schema[field];
      const value = req.body[field];
      
      // Check required
      if (rules.required && !value) {
        errors.push(`${field} is required`);
        continue;
      }
      
      // Skip if optional and not provided
      if (!rules.required && !value) continue;
      
      // Type validation
      if (rules.type === 'string' && typeof value !== 'string') {
        errors.push(`${field} must be a string`);
      }
      
      if (rules.type === 'number' && typeof value !== 'number') {
        errors.push(`${field} must be a number`);
      }
      
      if (rules.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          errors.push(`${field} must be a valid email`);
        }
      }
      
      // Length validation
      if (rules.minLength && value.length < rules.minLength) {
        errors.push(`${field} must be at least ${rules.minLength} characters`);
      }
      
      if (rules.maxLength && value.length > rules.maxLength) {
        errors.push(`${field} must be at most ${rules.maxLength} characters`);
      }
      
      // Range validation
      if (rules.min !== undefined && value < rules.min) {
        errors.push(`${field} must be at least ${rules.min}`);
      }
      
      if (rules.max !== undefined && value > rules.max) {
        errors.push(`${field} must be at most ${rules.max}`);
      }
    }
    
    if (errors.length > 0) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors
      });
    }
    
    next();
  };
};

module.exports = validate;
```

### middleware/rateLimit.js Template

```javascript
const rateLimit = {};

const createRateLimiter = (options = {}) => {
  const windowMs = options.windowMs || 60000; // 1 minute
  const maxRequests = options.max || 10;
  
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    
    // Initialize tracking for this IP
    if (!rateLimit[ip]) {
      rateLimit[ip] = {
        count: 1,
        resetTime: now + windowMs
      };
      return next();
    }
    
    // Reset window if expired
    if (now > rateLimit[ip].resetTime) {
      rateLimit[ip] = {
        count: 1,
        resetTime: now + windowMs
      };
      return next();
    }
    
    // Check if under limit
    if (rateLimit[ip].count < maxRequests) {
      rateLimit[ip].count++;
      return next();
    }
    
    // Rate limit exceeded
    const resetTime = new Date(rateLimit[ip].resetTime).toISOString();
    res.status(429).json({
      error: 'Too many requests',
      message: `Rate limit exceeded. Try again after ${resetTime}`,
      resetTime,
      limit: maxRequests,
      window: `${windowMs / 1000} seconds`
    });
  };
};

module.exports = createRateLimiter;
```

### middleware/errorHandler.js Template

```javascript
// Custom error class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

// Error handling middleware
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  
  // Log error
  console.error('\n🔴 ERROR OCCURRED:');
  console.error('Message:', err.message);
  console.error('Status:', err.statusCode);
  
  if (process.env.NODE_ENV === 'development') {
    console.error('Stack:', err.stack);
  }
  
  // Send response
  if (process.env.NODE_ENV === 'development') {
    // Development - send full error
    res.status(err.statusCode).json({
      status: err.status,
      error: err.message,
      stack: err.stack
    });
  } else {
    // Production - only send operational errors
    if (err.isOperational) {
      res.status(err.statusCode).json({
        status: err.status,
        message: err.message
      });
    } else {
      res.status(500).json({
        status: 'error',
        message: 'Something went wrong'
      });
    }
  }
};

// 404 handler
const notFound = (req, res, next) => {
  const error = new AppError(`Cannot find ${req.originalUrl}`, 404);
  next(error);
};

module.exports = { AppError, errorHandler, notFound };
```

### routes/public.js Template

```javascript
const express = require('express');
const router = express.Router();

// GET /api/public/info
router.get('/info', (req, res) => {
  res.json({
    success: true,
    message: 'Public API Information',
    version: '1.0.0',
    endpoints: {
      public: '/api/public/*',
      users: '/api/users/* (auth required)',
      admin: '/api/admin/* (admin role required)'
    }
  });
});

// GET /api/public/status
router.get('/status', (req, res) => {
  res.json({
    success: true,
    status: 'operational',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
```

### routes/users.js Template

```javascript
const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { AppError } = require('../middleware/errorHandler');

// Sample validation schema
const userSchema = {
  name: {
    required: true,
    type: 'string',
    minLength: 2,
    maxLength: 50
  },
  email: {
    required: true,
    type: 'email'
  },
  age: {
    required: false,
    type: 'number',
    min: 18,
    max: 100
  }
};

// GET /api/users/profile (protected)
router.get('/profile', authenticate, (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

// POST /api/users (with validation)
router.post('/', validate(userSchema), (req, res) => {
  const newUser = {
    id: Date.now(),
    ...req.body,
    role: 'user',
    createdAt: new Date().toISOString()
  };
  
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    user: newUser
  });
});

module.exports = router;
```

### routes/admin.js Template

```javascript
const express = require('express');
const router = express.Router();
const { authenticate, authorize, users } = require('../middleware/auth');
const { AppError } = require('../middleware/errorHandler');

// All routes require authentication and admin role
router.use(authenticate);
router.use(authorize('admin'));

// GET /api/admin/users
router.get('/users', (req, res) => {
  res.json({
    success: true,
    count: users.length,
    users: users.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role
    }))
  });
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', (req, res, next) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return next(new AppError('User not found', 404));
  }
  
  // Prevent deleting yourself
  if (userId === req.user.id) {
    return next(new AppError('Cannot delete your own account', 400));
  }
  
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'User deleted successfully',
    user: {
      id: deletedUser.id,
      name: deletedUser.name
    }
  });
});

module.exports = router;
```

### server.js Template

```javascript
const express = require('express');
const app = express();

// Middleware
const logger = require('./middleware/logger');
const createRateLimiter = require('./middleware/rateLimit');
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Routes
const publicRoutes = require('./routes/public');
const userRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');
const { users } = require('./middleware/auth');

const PORT = 3000;

// Global middleware
app.use(express.json());
app.use(logger);
app.use(createRateLimiter({ max: 100, windowMs: 60000 })); // 100 req/min

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'API with Middleware System',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Auth endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      error: 'Email and password are required'
    });
  }
  
  const user = users.find(u => u.email === email);
  
  if (!user || password !== 'password123') {
    return res.status(401).json({
      error: 'Invalid credentials'
    });
  }
  
  res.json({
    success: true,
    token: user.token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

// Mount routes
app.use('/api/public', publicRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

// Error handling
app.all('*', notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('\n📋 Available test credentials:');
  console.log('Admin: admin@example.com / password123 (token: admin-token-456)');
  console.log('User:  user@example.com / password123 (token: user-token-123)');
});
```

---

## 📤 Submission

1. Create the `api-middleware/` folder with all files
2. Test all endpoints with different scenarios
3. Verify error handling works correctly
4. Add to repository: `modules/3-backend/codes/w7d4/api-middleware/`
5. Submit via your bootcamp submission system

**Testing Checklist**:
- [ ] Logger shows all request details
- [ ] Public routes work without authentication
- [ ] Protected routes require valid token
- [ ] Admin routes require admin role
- [ ] Validation rejects invalid data
- [ ] Rate limiter blocks after limit exceeded
- [ ] 404 handler catches undefined routes
- [ ] Error handler formats errors correctly
- [ ] Different responses for dev vs production

---

## 🌟 Bonus Challenges (Optional)

1. **Request ID Tracking**
   - Generate unique ID for each request
   - Include in logs and error responses
   - Add to response headers

2. **CORS Middleware**
   - Create custom CORS middleware
   - Configure allowed origins, methods, headers
   - Handle preflight requests

3. **API Key Authentication**
   - Alternative auth method using API keys
   - Store in headers: `X-API-Key: abc123`
   - Different rate limits per API key

4. **Async Wrapper**
   - Create `catchAsync` helper for async routes
   - Automatically catch async errors

5. **Response Time Header**
   - Add `X-Response-Time` header
   - Show request processing duration

6. **Request Size Limiter**
   - Reject requests with body > certain size
   - Return 413 Payload Too Large

---

**Good luck! 🚀**
