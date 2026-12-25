# Week 9 Day 1 - Homework Assignment

## Environment Configuration for Blog API

---

## 📋 Problem

Configure your Blog API with proper environment variable management for development, testing, and production environments. Secure all sensitive data and implement configuration validation.

**Requirements:**

Your environment configuration must include:

1. **Environment Files**
   - `.env.example` - Template with all required variables
   - `.env.development` - Development settings
   - `.env.production` - Production settings (simulated)
   - `.gitignore` - Prevent committing secrets

2. **Configuration Module** (`config/index.js`)
   - Load environment variables based on NODE_ENV
   - Validate all required variables
   - Type conversion (string → number, boolean)
   - Freeze config object
   - Environment flags (isDevelopment, isProduction)

3. **Database Configuration**
   - Development: Local MongoDB
   - Production: MongoDB Atlas (simulate with connection string)
   - Connection options

4. **JWT Configuration**
   - Secret key (minimum 32 characters)
   - Token expiration
   - Refresh token expiration

5. **Email Configuration**
   - SMTP settings
   - Authentication credentials
   - From address

6. **File Upload Configuration**
   - Max file size
   - Allowed file types
   - Upload directory path

7. **CORS Configuration**
   - Client URL
   - Credentials support
   - Environment-specific origins

8. **Rate Limiting Configuration**
   - Window duration
   - Max requests per window
   - Different limits per environment

9. **Logging Configuration**
   - Log level per environment
   - Pretty printing in development

10. **Validation** (`config/validate.js`)
    - Check required variables exist
    - Validate PORT range
    - Validate NODE_ENV values
    - Validate MONGODB_URI format
    - Validate JWT_SECRET length

**Save as**: Update Blog API with environment configuration

---

## 🎯 End Result

Your application should:

1. **Load correct environment** based on NODE_ENV
2. **Validate configuration** on startup
3. **Show clear errors** for missing/invalid variables
4. **Keep secrets secure** (not in Git)
5. **Run different configs** without code changes

**Startup Output (Development)**:
```
✓ Loaded .env.development
✓ Environment variables validated

╔════════════════════════════════════════╗
║   Blog API Server                      ║
╠════════════════════════════════════════╣
║   Environment: development             ║
║   Port:        5000                    ║
║   Database:    mongodb://localhost:... ║
║   Log Level:   debug                   ║
╚════════════════════════════════════════╝

Server is running on http://localhost:5000
```

**Startup Output (Production)**:
```
✓ Loaded .env.production
✓ Environment variables validated

╔════════════════════════════════════════╗
║   Blog API Server                      ║
╠════════════════════════════════════════╣
║   Environment: production              ║
║   Port:        80                      ║
║   Database:    mongodb+srv://cluster...║
║   Log Level:   error                   ║
╚════════════════════════════════════════╝

Server is running on http://localhost:80
```

**Error Example (Missing Variable)**:
```
Error: Missing required environment variables: JWT_SECRET, MONGODB_URI
```

---

## 💡 Hints

**Getting Started:**

1. Install dotenv:
   ```bash
   npm install dotenv
   ```

2. Create directory structure:
   ```
   config/
   ├── env.js          # Load .env files
   ├── validate.js     # Validation logic
   ├── database.js     # DB connection
   └── index.js        # Main config export
   ```

3. Start with `.env.example` template
4. Copy to `.env.development` and fill values
5. Update `.gitignore`
6. Create config modules
7. Update `server.js` to use config

**Environment Files:**

**`.env.example`**:
```env
# Server Configuration
PORT=5000
NODE_ENV=development
HOST=localhost

# Database
MONGODB_URI=mongodb://localhost:27017/blog_dev

# JWT
JWT_SECRET=your_jwt_secret_minimum_32_characters_long
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# Email Service (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password
EMAIL_FROM=Blog API <noreply@blogapi.com>

# File Upload
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif,image/webp
UPLOAD_PATH=./uploads

# Client
CLIENT_URL=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

# Logging
LOG_LEVEL=debug
LOG_PRETTY=true
```

**`.env.development`**:
```env
NODE_ENV=development
PORT=5000
HOST=localhost

# Local MongoDB
MONGODB_URI=mongodb://localhost:27017/blog_dev

# Development JWT (less secure for testing)
JWT_SECRET=dev_secret_key_for_testing_only_32chars
JWT_EXPIRE=30d

# Email (optional in dev, can use console)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=test@example.com
EMAIL_PASSWORD=test_password

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Client
CLIENT_URL=http://localhost:3000

# Relaxed rate limiting
RATE_LIMIT_MAX=1000

# Detailed logging
LOG_LEVEL=debug
LOG_PRETTY=true
```

**`.env.production`** (simulate):
```env
NODE_ENV=production
PORT=80
HOST=0.0.0.0

# MongoDB Atlas
MONGODB_URI=mongodb+srv://admin:secure_password@cluster0.mongodb.net/blog_prod?retryWrites=true&w=majority

# Strong JWT secret
JWT_SECRET=super_strong_production_secret_key_min_32_chars_generated_securely
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# Production email service
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASSWORD=your_sendgrid_api_key
EMAIL_FROM=Blog Platform <noreply@yourdomain.com>

# File Upload
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/png,image/gif
UPLOAD_PATH=/var/www/uploads

# Production client
CLIENT_URL=https://yourblog.com

# Strict rate limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

# Error logging only
LOG_LEVEL=error
LOG_PRETTY=false
```

**`.gitignore`** (update):
```gitignore
node_modules/
uploads/

# Environment files (IMPORTANT!)
.env
.env.local
.env.*.local
.env.development
.env.test
.env.production

# Keep example file
!.env.example

# Logs
*.log
npm-debug.log*
```

**Configuration Modules:**

**`config/env.js`**:
```javascript
const path = require('path');
const fs = require('fs');

// Determine which .env file to load based on NODE_ENV
const envFile = `.env.${process.env.NODE_ENV || 'development'}`;
const envPath = path.resolve(process.cwd(), envFile);

// Load environment-specific file
if (fs.existsSync(envPath)) {
  require('dotenv').config({ path: envPath });
  console.log(`✓ Loaded ${envFile}`);
} else {
  // Fallback to default .env
  require('dotenv').config();
  console.log('✓ Loaded .env (fallback)');
}
```

**`config/validate.js`**:
```javascript
const validateConfig = () => {
  // List of required environment variables
  const required = [
    'PORT',
    'NODE_ENV',
    'MONGODB_URI',
    'JWT_SECRET'
  ];
  
  // Check for missing variables
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
      `Please check your .env file against .env.example`
    );
  }
  
  // Validate PORT
  const port = parseInt(process.env.PORT, 10);
  if (isNaN(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be a number between 1 and 65535');
  }
  
  // Validate NODE_ENV
  const validEnvs = ['development', 'test', 'production'];
  if (!validEnvs.includes(process.env.NODE_ENV)) {
    throw new Error(
      `NODE_ENV must be one of: ${validEnvs.join(', ')}\n` +
      `Received: ${process.env.NODE_ENV}`
    );
  }
  
  // Validate MONGODB_URI format
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
    throw new Error(
      'MONGODB_URI must start with mongodb:// or mongodb+srv://\n' +
      `Received: ${mongoUri.substring(0, 20)}...`
    );
  }
  
  // Validate JWT_SECRET length
  if (process.env.JWT_SECRET.length < 32) {
    throw new Error(
      'JWT_SECRET must be at least 32 characters long for security\n' +
      `Current length: ${process.env.JWT_SECRET.length}`
    );
  }
  
  // Validate MAX_FILE_SIZE if provided
  if (process.env.MAX_FILE_SIZE) {
    const maxSize = parseInt(process.env.MAX_FILE_SIZE, 10);
    if (isNaN(maxSize) || maxSize < 0) {
      throw new Error('MAX_FILE_SIZE must be a positive number (bytes)');
    }
  }
  
  console.log('✓ Environment variables validated');
};

module.exports = validateConfig;
```

**`config/index.js`**:
```javascript
// Load environment variables FIRST
require('./env');

// Validate configuration
const validateConfig = require('./validate');
validateConfig();

// Helper functions for type conversion
const toInt = (value, defaultValue) => {
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
};

const toBool = (value) => {
  return value === 'true' || value === '1' || value === true;
};

const toArray = (value, separator = ',') => {
  if (!value) return [];
  return value.split(separator).map(item => item.trim());
};

// Build configuration object
const config = {
  // Environment
  env: process.env.NODE_ENV,
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',
  
  // Server
  server: {
    port: toInt(process.env.PORT, 3000),
    host: process.env.HOST || 'localhost'
  },
  
  // Database
  database: {
    uri: process.env.MONGODB_URI,
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true
    }
  },
  
  // JWT
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRE || '7d',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRE || '30d'
  },
  
  // CORS
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
  },
  
  // File Upload
  upload: {
    maxSize: toInt(process.env.MAX_FILE_SIZE, 5 * 1024 * 1024), // 5MB default
    allowedTypes: toArray(process.env.ALLOWED_FILE_TYPES),
    path: process.env.UPLOAD_PATH || './uploads'
  },
  
  // Email
  email: {
    host: process.env.EMAIL_HOST,
    port: toInt(process.env.EMAIL_PORT, 587),
    secure: toBool(process.env.EMAIL_SECURE),
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    },
    from: process.env.EMAIL_FROM || 'noreply@blogapi.com'
  },
  
  // Rate Limiting
  rateLimit: {
    windowMs: toInt(process.env.RATE_LIMIT_WINDOW, 15) * 60 * 1000, // Convert minutes to ms
    max: toInt(process.env.RATE_LIMIT_MAX, 100),
    message: 'Too many requests from this IP, please try again later'
  },
  
  // Logging
  logging: {
    level: process.env.LOG_LEVEL || (config.isDevelopment ? 'debug' : 'info'),
    pretty: toBool(process.env.LOG_PRETTY)
  }
};

// Freeze config to prevent modifications at runtime
Object.freeze(config);

module.exports = config;
```

**`config/database.js`**:
```javascript
const mongoose = require('mongoose');
const config = require('./index');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(config.database.uri, config.database.options);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
    // Log database name
    if (config.isDevelopment) {
      console.log(`Database Name: ${conn.connection.name}`);
    }
    
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

**Update `server.js`**:
```javascript
const config = require('./config');
const app = require('./app');
const connectDB = require('./config/database');

// Connect to database
connectDB();

// Start server
const server = app.listen(config.server.port, () => {
  console.log(`
╔════════════════════════════════════════╗
║   Blog API Server                      ║
╠════════════════════════════════════════╣
║   Environment: ${config.env.padEnd(24)} ║
║   Port:        ${config.server.port.toString().padEnd(24)} ║
║   Database:    ${config.database.uri.substring(0, 20)}... ║
║   Log Level:   ${config.logging.level.padEnd(24)} ║
╚════════════════════════════════════════╝
  `);
  
  if (config.isDevelopment) {
    console.log(`Server is running on http://${config.server.host}:${config.server.port}`);
    console.log(`API Docs: http://${config.server.host}:${config.server.port}/api-docs`);
  }
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  console.log(`\n${signal} signal received: closing HTTP server`);
  
  server.close(() => {
    console.log('HTTP server closed');
    
    // Close database connection
    mongoose.connection.close(false, () => {
      console.log('MongoDB connection closed');
      process.exit(0);
    });
  });
  
  // Force close after 10 seconds
  setTimeout(() => {
    console.error('Forcing shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  gracefulShutdown('Unhandled Rejection');
});
```

**Update `package.json`** (add scripts):
```json
{
  "scripts": {
    "dev": "NODE_ENV=development nodemon server.js",
    "start": "NODE_ENV=production node server.js",
    "test": "NODE_ENV=test jest",
    "prod:simulate": "NODE_ENV=production node server.js"
  }
}
```

**Use Config Throughout App:**

```javascript
// app.js
const config = require('./config');
const cors = require('cors');

// CORS
app.use(cors(config.cors));

// Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit(config.rateLimit);
app.use('/api/', limiter);

// File upload
app.use('/uploads', express.static(config.upload.path));

// controllers/authController.js
const config = require('../config');
const jwt = require('jsonwebtoken');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn
  });
};
```

**Common Pitfalls to Avoid:**

- ❌ Committing `.env` files to Git
- ❌ Not validating environment variables on startup
- ❌ Using wrong data types (strings instead of numbers)
- ❌ Hardcoding values in production
- ❌ Not having a `.env.example` for team members
- ❌ Using weak JWT secrets (< 32 characters)
- ❌ Not freezing config object (allowing runtime modifications)
- ❌ Loading environment files after using process.env

---

## 📤 Submission

1. Create all environment files (`.env.example`, `.env.development`, `.env.production`)
2. Create config modules (`config/env.js`, `config/validate.js`, `config/index.js`, `config/database.js`)
3. Update `.gitignore` to exclude `.env` files
4. Update `server.js` to use config
5. Test with different NODE_ENV values
6. Verify validation catches invalid configs
7. Submit repository (without .env files!)

---

## 🌟 Bonus Challenges (Optional)

If you finish early, try these:

1. **Config Schema Validation**
   ```bash
   npm install joi
   ```
   
   ```javascript
   const Joi = require('joi');
   
   const configSchema = Joi.object({
     PORT: Joi.number().port().required(),
     NODE_ENV: Joi.string().valid('development', 'test', 'production').required(),
     MONGODB_URI: Joi.string().uri().required(),
     JWT_SECRET: Joi.string().min(32).required()
   });
   
   const { error } = configSchema.validate(process.env, { allowUnknown: true });
   if (error) {
     throw new Error(`Config validation error: ${error.message}`);
   }
   ```

2. **Masked Console Logging**
   ```javascript
   const safeLog = (config) => {
     const masked = JSON.parse(JSON.stringify(config));
     const sensitiveKeys = ['secret', 'password', 'key', 'token'];
     
     const mask = (obj) => {
       for (let key in obj) {
         if (typeof obj[key] === 'object') {
           mask(obj[key]);
         } else if (sensitiveKeys.some(s => key.toLowerCase().includes(s))) {
           obj[key] = '***REDACTED***';
         }
       }
     };
     
     mask(masked);
     return masked;
   };
   
   console.log('Config:', safeLog(config));
   ```

3. **Dynamic Config Reloading**
   ```javascript
   const fs = require('fs');
   const chokidar = require('chokidar');
   
   // Watch .env file for changes (development only)
   if (config.isDevelopment) {
     const watcher = chokidar.watch('.env.development');
     
     watcher.on('change', () => {
       console.log('.env file changed, reloading config...');
       // Reload logic here
     });
   }
   ```

4. **Health Check Endpoint**
   ```javascript
   // routes/health.js
   const config = require('../config');
   
   router.get('/health', (req, res) => {
     res.json({
       status: 'healthy',
       environment: config.env,
       uptime: process.uptime(),
       timestamp: new Date().toISOString(),
       database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
     });
   });
   ```

---

## ✅ Testing Checklist

- [ ] `.env.example` contains all required variables
- [ ] `.env.development` works with local setup
- [ ] `.env.production` simulates production settings
- [ ] `.gitignore` excludes all `.env` files except `.env.example`
- [ ] Config validation catches missing variables
- [ ] Config validation catches invalid PORT
- [ ] Config validation catches invalid NODE_ENV
- [ ] Config validation catches short JWT_SECRET
- [ ] Config validation catches invalid MONGODB_URI format
- [ ] Server starts successfully with `npm run dev`
- [ ] Server shows environment info on startup
- [ ] Config is frozen (cannot be modified)
- [ ] Type conversions work (PORT is number, LOG_PRETTY is boolean)
- [ ] Environment-specific values load correctly
- [ ] Can switch between environments with NODE_ENV

Your environment configuration is complete when you can run in different environments without changing code!
