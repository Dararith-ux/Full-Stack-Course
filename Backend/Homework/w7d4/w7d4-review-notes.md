# W7D4 API Middleware — Quick Review

## Middleware basics

Express middleware has this shape:

```js
const middleware = (req, res, next) => {
  // inspect or update the request/response
  next(); // continue to the next middleware or route
};
```

Send a response with `res.status(...).json(...)` to finish the request. Use `next(error)` to pass an error to error-handling middleware.

## 1. JSON body parser

```js
app.use(express.json());
```

Add it before routes that need JSON input. Parsed fields become available as `req.body`.

## 2. Logger — `middleware/logger.js`

Implementation pattern:

```js
const logger = (req, res, next) => {
  const start = Date.now();
  console.log(new Date().toISOString(), req.method, req.originalUrl);
  console.log('IP:', req.ip, 'Headers:', req.headers, 'Body:', req.body);

  res.on('finish', () => {
    const duration = Date.now() - start;
    const color = res.statusCode < 400 ? '\x1b[32m' : '\x1b[31m';
    console.log(`${color}${res.statusCode}\x1b[0m (${duration} ms)`);
  });

  next();
};

export default logger;
```

Attach globally with `app.use(logger);`. The `finish` event lets the logger record the final status and response time.

## 3. Authentication — `middleware/auth.js`

Implementation pattern:

```js
const authenticate = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = header.slice('Bearer '.length);
  const user = users.find((item) => item.token === token);
  if (!user) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  req.user = user; // pass authenticated user to later middleware/routes
  next();
};
```

Use on a protected route: `router.get('/profile', authenticate, handler);`.

## 4. Authorization — `middleware/auth.js`

This is a middleware factory: it accepts allowed roles and returns middleware.

```js
const authorize = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ error: 'Insufficient permissions' });
  }
  next();
};
```

Run authentication before authorization:

```js
router.use(authenticate);
router.use(authorize('admin')); // or authorize('admin', 'moderator')
```

## 5. Validation — `middleware/validate.js`

Implementation pattern: iterate through a schema, collect errors, then either return `400` or continue.

```js
const validate = (schema) => (req, res, next) => {
  const errors = [];
  const body = req.body ?? {};

  for (const [field, rules] of Object.entries(schema)) {
    const value = body[field];
    const missing = value === undefined || value === null || value === '';
    if (rules.required && missing) {
      errors.push(`${field} is required`);
      continue;
    }
    if (missing) continue;

    if (rules.type === 'string' && typeof value !== 'string') {
      errors.push(`${field} must be a string`);
    }
    if (rules.type === 'number' && typeof value !== 'number') {
      errors.push(`${field} must be a number`);
    }
    if (rules.type === 'email' &&
        (typeof value !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
      errors.push(`${field} must be a valid email`);
    }
    if (rules.minLength && value.length < rules.minLength) {
      errors.push(`${field} must be at least ${rules.minLength} characters`);
    }
    if (rules.maxLength && value.length > rules.maxLength) {
      errors.push(`${field} must be at most ${rules.maxLength} characters`);
    }
    if (rules.min !== undefined && value < rules.min) {
      errors.push(`${field} must be at least ${rules.min}`);
    }
    if (rules.max !== undefined && value > rules.max) {
      errors.push(`${field} must be at most ${rules.max}`);
    }
  }

  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });
  next();
};

export { validate };
```

Example schema and route use:

```js
const userSchema = {
  name: { required: true, type: 'string', minLength: 2, maxLength: 50 },
  email: { required: true, type: 'email' },
  age: { required: false, type: 'number', min: 18, max: 100 }
};

router.post('/', validate(userSchema), createUser);
```

## 6. Rate limiting — `middleware/rateLimit.js`

Implementation pattern: a factory configures a time window and request limit; timestamps are grouped by IP.

```js
const requestsByIp = new Map();

const createRateLimiter = ({ windowMs = 60_000, max = 10 } = {}) =>
  (req, res, next) => {
    const now = Date.now();
    const cutoff = now - windowMs;
    const recent = (requestsByIp.get(req.ip) ?? [])
      .filter((time) => time > cutoff);

    if (recent.length >= max) {
      const resetTime = new Date(recent[0] + windowMs).toISOString();
      return res.status(429).json({ error: 'Rate limit exceeded', resetTime });
    }

    recent.push(now);
    requestsByIp.set(req.ip, recent);
    next();
  };

export default createRateLimiter;
```

Attach globally with `app.use(createRateLimiter({ max: 10, windowMs: 60_000 }));`.

## 7. Error handling and 404 — `middleware/errorHandler.js`

`AppError` represents an expected error with an HTTP status. `notFound` forwards an error for unmatched routes. Express error middleware has **four** parameters.

```js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

const notFound = (req, res, next) =>
  next(new AppError(`Cannot find ${req.originalUrl}`, 404));

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  console.error(err.message, err.stack);

  if (process.env.NODE_ENV === 'development') {
    return res.status(statusCode).json({
      message: err.message,
      stack: err.stack
    });
  }
  if (err.isOperational) {
    return res.status(statusCode).json({ message: err.message });
  }
  res.status(500).json({ message: 'Something went wrong' });
};

export { AppError, notFound, errorHandler };
```

Mount both after all routes:

```js
app.use(notFound);
app.use(errorHandler);
```

Pass a route error to them with `return next(new AppError('User not found', 404));`.

## Route mounting

```js
app.use('/api/users', userRouter);
```

The router path is appended to the mount path. For example `userRouter.get('/profile', ...)` becomes `GET /api/users/profile`.

## Project endpoints

| Method | Path | Access / purpose |
|---|---|---|
| `POST` | `/api/auth/login` | Login; sample password is `password123` |
| `GET` | `/api/public/info` | Public information |
| `GET` | `/api/users/profile` | Requires a bearer token |
| `POST` | `/api/users` | Registration; validates name, email, optional age |
| `GET` | `/api/admin/users` | Requires admin role |
| `DELETE` | `/api/admin/users/:id` | Requires admin role; blocks self-deletion |

Sample tokens (`middleware/auth.js`):

```text
Admin: ${ADMIN_TOKEN}
User:  ${USER_TOKEN}
Mod:   ${MODERATOR_TOKEN}
```

Send a token as `Authorization: Bearer ${USER_TOKEN}`.

## Status codes and reminders

```text
200 OK                 Request succeeded
201 Created            Resource created
400 Bad Request        Invalid input
401 Unauthorized       Missing or invalid token
403 Forbidden          Valid token, insufficient role
404 Not Found          No matching route/resource
429 Too Many Requests  Rate limit exceeded
500 Internal Error     Unexpected server error
```

- The demo uses in-memory sample users and the shared mock password `password123`; it is not real password storage.
- Users and rate-limit counts reset when the server restarts.
- `NODE_ENV=development` makes the error handler include a stack trace.
