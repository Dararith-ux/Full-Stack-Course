import taskSchema from '../models/Task.js';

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