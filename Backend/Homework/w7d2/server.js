const express = require('express')
let tasks = require('./src/tasks.js')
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

app.get('/api/tasks/:id', (req, res) => {
    const { id } = req.params
    const task = tasks.find((t) => t.id == id)

    if (!task) {
        return res.status(404).json(
            {
                success: true,
                message: "Task not found"
            }
        )
    }

    return res.status(200).json(
        {
            success: true,
            message: `Task ${id}`,
            data: task
        }
    )
})


app.post('/api/tasks', (req, res) => {
    const { title, description, completed, priority } = req.body
    const newTask = {
        id: tasks.length + 1,
        title: title,
        description: description,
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
            data: tasks
        }
    )
}
)

app.put('/api/tasks/:id', (req, res) => {
    const { id } = req.params

    const task = tasks.find((t) => t.id == id)
    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found",
        })
    }
    const { title, description, completed, priority } = req.body
    task.title = title
    task.description = description
    task.completed = completed
    task.priority = priority
    task.createdAt = new Date().toISOString()
    return res.status(200).json({
        success: true,
        message: "Edited task successfully",
        data: task
    })
})

app.patch('/api/tasks/:id', (req, res) => {
    const { id } = req.params

    const task = tasks.find((t) => t.id == id)
    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        })
    }
    task.completed = !task.completed
    return res.status(200).json({
        success: true,
        message: "Task status updated successfully",
        data: task
    })
})

app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params
    if (!tasks.find((t) => t.id == id)) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        })
    }
    tasks = tasks.filter((t) => t.id != id)
    return res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        data: tasks
    })

})


app.get('/api/tasks/priority/:level', (req, res) => {

    const { level } = req.params

    if (!['low', 'medium', 'high'].includes(level)) {
        return res.status(404).json({
            success: false,
            message: "Priority must be low, medium or high"
        })
    }

    const filteredTask = tasks.filter((task) => task.priority == level)
    return res.status(200).json({
        success: true,
        message: `Filtered task priority: ${level}`,
        data: filteredTask
    })
})

app.get('/api/stats', (req, res) => {

    const total = tasks.length
    const completed = tasks.filter((task) => task.completed).length

    const low = tasks.filter((task) => task.priority == 'low').length
    const medium = tasks.filter((task) => task.priority == 'medium').length
    const high = tasks.filter((task) => task.priority == 'high').length

    return res.status(200).json({
        success: true,
        message: `Task stats`,
        total,
        completed,
        pending: total - completed,
        byPriority: { low, medium, high }
    })
})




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