import mongoose from "mongoose";
const postSchema = new mongoose.Schema({
    author:{
        type: Object,
        required:true,
    },
    content:{
        type:String,
        required:true,
        trim:true,
    },
})
const Post = mongoose.model("Post",postSchema);
export default Post;