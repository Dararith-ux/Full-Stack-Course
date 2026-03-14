import mongoose from "mongoose";
const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 5,
        maxlength: 200,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        maxlength: 1000,
        trim: true,
    },
    status: {
        type: String,
        enum: ["pending", "in-progress", "completed"],
        default: "pending",
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium",
    },
    dueDate: {
        type: Date,
    },
    tags: {
        type: [String],
        default: [],
    },
    completedAt: {
        type: Date,
    }
}, {
    timestamps: true,
    
})

taskSchema.pre('save', function (next){
    if(this.isModified('status')){
        if(this.status === 'completed' && !this.completedAt){
            this.completedAt = new Date();
        } else if(this.status !== 'completed'){
            this.completedAt = null;
        }
    }
    next();
})

taskSchema.virtual('isOverdue').get(function() {
    if(this.status === 'completed' || !this.dueDate) return false;
    return new Date() > this.dueDate;
});

taskSchema.set('toJSON', { virtuals: true });
taskSchema.set('toObject', { virtuals: true });

const Task = mongoose.model('Task', taskSchema);
export default Task;