import Task from "../models/Task.js";
//create

export const createTask = async (req, res) => {
    const task = new Task(req.body);
    const createdTask = await task.save();
    if(createdTask){
        res.status(201).json({
            success: true,
            data: createdTask,
        })
    }else{
        res.status(400).json({
            success: false,
            message: "Failed to create task"
        });
    }
}

// get all tasks
export const getAllTasks = async (req, res) => {
    const tasks = await Task.find({});
    if(tasks){
        res.status(200).json({
            success: true,
            data: tasks,
        });
    }else{
        res.status(404).json({
            success: false,
            message: "Tasks not found"
        });
    }
}

// get a single task
export const getTaskById = async (req, res) => {
    const task = await Task.findById(req.params.id)
    if (task) {
        res.status(201).json({
            success: true,
            data: task,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "Task not found",
        });
    }
}

// update Task

export const updateTaskById = async (req, res) => {
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidator: true }
    );
    if (task) {
        res.status(201).json({
            success: true,
            data: task,
        })
    } else {
        res.status(404).json({
            success: false,
            message: "Book not found"
        })
    }
}

//delete
export const deleteTaskById = async (req, res) => {
    const task = Task.findByIdAndDelete(req.params.id)
    if (task){
        res.status(201).json({
            success:true,
            message: "Task deleted"
        })
    }else{
        res.status(201).json({
            success:false,
            message: "Task not found"
        })
    }
}
