import express from 'express'   
import dotenv from 'dotenv'
import connectDB from './src/config/database.js'
import router from './src/routers/index.js'
dotenv.config()
const app = express()

// Connect to MongoDB
connectDB()

// Middleware
app.use(express.json())

// Routes
app.get('/', (req, res) => {
  res.send('Hello, World!')
})

app.use('/api', router)

// Start the server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`🚀Server is running on port ${PORT}`)
})