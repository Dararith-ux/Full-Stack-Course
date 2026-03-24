import mongoose from "mongoose";
const postSchema = new mongoose.Schema({
    author: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: "User",
    },
    content: {
        type: String,
        required: true,
        trim: true,
    },
    texts: {
        type: String,
        required: true,
    }
},
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: {
            virtuals: true
        }
    })
const Post = mongoose.model("Post", postSchema);
export default Post;