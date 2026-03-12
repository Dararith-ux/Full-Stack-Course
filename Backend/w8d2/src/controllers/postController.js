
export const getAllPosts = (req, res)=>{
    res.json({message: "Get all posts"})
}

export const getPostById = (req, res)=>{
    const postId = req.params.id;
    res.json({message: `Get post with ID: ${postId}`})
}
export const createPost = (req, res)=>{
    const postData = req.body;
    res.status(201).json({message: "Create post", data: postData})
}
export const updatePost = (req, res)=>{
    const postId = req.params.id;
    res.json({message: `Update post with ID: ${postId}`})
}
export const deletePost = (req, res)=>{
    const postId = req.params.id;
    res.status(204).send();
}