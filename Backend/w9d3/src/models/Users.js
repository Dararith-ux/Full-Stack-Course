import mongoose from "mongoose";
const ageValidator = (value)=>{
    return value >=18 && value <=100
}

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
    },
    age:{
        type:Number,
        required:true,
        validate:{
            validator: ageValidator,
            message: "Age must be above 18 years old and under 100."
        },
        default: 18
    },
    dateOfBirth:{
        type:Date,
        required:true,
    },
    password:{
        type:String,
        required:true,
        select: false, 
    }
},{
    timestamps : true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
})

userSchema.virtual('posts', {
    ref: 'Post',           // Model to query
    localField: '_id',     // Author's _id
    foreignField: 'author' // Book's author field
});

userSchema.virtual('postCount', {
    ref: 'Post',
    localField: '_id',
    foreignField: 'author',
    count: true  // Just count, don't return documents
});



const User = mongoose.model("User",userSchema);
export default User;