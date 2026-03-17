import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        trim:true,
    },
    lastName:{
        type:String,
        required:true,
        trim:true,
    },
    userName:{
        type:String,
        trim:true,
    },
    gender:{
        type: String,
        required: true
    },
    age:{
        type:Number,
        required:true,
    },
    dateOfBirth:{
        type:Date,
        required:true,
    },
})
const User = mongoose.model("User",userSchema);
export default User;