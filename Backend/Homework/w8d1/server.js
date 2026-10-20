import express from 'express'   
import dotenv from 'dotenv'
import connectDB from './configs/database.js'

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

// Start the server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`🚀Server is running on port ${PORT}`)
})