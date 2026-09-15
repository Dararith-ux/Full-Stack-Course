const express = require('express')
const tasks = require('./src/tasks.js')
const app = express()

const PORT = 3000

app.use(express.json())





app.get('/api/health', (req, res) => {
    return res.status(200).json(
        {
            success: true,
            message: "Server is healthy!!!!!"
        }
    )
})

app.get('/api', (req, res) => {
    return res.status(200).json(
        {
            success: true,
            message: "Welcome to Task API"

        }
    )
})

app.get('/api/tasks', (req, res) => {
    return res.status(200).json(
        {
            success: true,
            message: "Task responses",
            data: tasks
        }
    )
})


app.post('/api/tasks', (req, res) => {
    const { title, description, completed, priority } = req.body
    const newTask = {
        id: tasks.length + 1,
        title,
        description,
        completed: completed || false,
        priority: priority || 'low',
        createdAt: new Date().toISOString()
    }

    const validation = validateTask(newTask)
    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            message: validation.message
        })
    }

    tasks.push(newTask)

    return res.status(201).json(
        {
            success: true,
            message: "Task created successfully",
            data: newTask
        }
    )
}
)

function validateTask(task) {
    const { title, description, priority } = task;

    if (!title || !description) {
        return {
            valid: false,
            message: 'Title and description are required'
        };
    }

    if (!priority || !['low', 'medium', 'high'].includes(priority)) {
        return {
            valid: false,
            message: 'Priority must be low, medium, or high'
        };
    }

    return { valid: true };
}


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})