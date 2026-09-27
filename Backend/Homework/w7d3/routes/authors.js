import express from "express";
import { authors as initialAuthor, posts as initialPosts  } from "../src/data.js";
let authors = [...initialAuthor];
let posts = [...initialPosts]

const authorRouter = express.Router();
authorRouter.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Successfully get authors",
        data: authors
    });
});


authorRouter.get("/:id", (req, res) => {
    const authorId = parseInt(req.params.id);
    const author = authors.find(a => a.id === authorId);

    if (!author) {
        return res.status(404).json({
            success: false,
            message: "Author not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Successfully get author",
        data: author
    });
});


authorRouter.post("/", (req, res) => {
    const { name, email, bio } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and Email are required."
        });
    }

    const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailFormat.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email format."
        });
    }
    const newAuthor = {
        id: authors.length + 1,
        name: name,
        email: email,
        bio: bio || "Lorem ipsum....",
        createdAt: new Date().toISOString()
    };

    authors.push(newAuthor);

    return res.status(201).json({
        success: true,
        message: "Successfully created new author.",
        data: newAuthor
    });
});


authorRouter.put("/:id", (req, res) => {
    const authorId = parseInt(req.params.id);
    const { name, email, bio } = req.body;

    const author = authors.find(a => a.id === authorId);
    if (!author) {
        return res.status(404).json({
            success: false,
            message: "Author not found"
        });
    }

    if (name) author.name = name;
    if (email) {
        const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailFormat.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email format."
            });
        }
        author.email = email;
    }
    if (bio) author.bio = bio;

    return res.status(200).json({
        success: true,
        message: "Successfully updated author.",
        data: author
    });
});

authorRouter.delete("/:id", (req, res) => {
    const authorId = parseInt(req.params.id)
    if(!authorId){
        return res.status(400).json({
            success: false,
            message: "Please input id"
        })
    }
    const deleteAuthor = authors.find((a)=> a.id === authorId)
    if(!deleteAuthor){
        return res.status(404).json({
            success: false,
            message: "Author not found."
        })
    }
    authors = authors.filter((a)=> a.id !== authorId)
    return res.status(200).json({
            success: true,
            message: `Deleted author ${authorId}, name: ${deleteAuthor.name}`,
            data: authors
        })
})




// nested routes

authorRouter.get("/:id/posts", (req, res) => {
    const authorId = parseInt(req.params.id);
    const author = authors.find(a => a.id === authorId);

    if (!author) {
        return res.status(404).json({
            success: false,
            message: "Author not found"
        });
    }

    const result = posts.filter((p) => p.authorId === authorId)

    res.status(200).json({
        success: true,
        message: `Successfully get post of author id ${authorId}, author name ${author.name}`,
        data: result
    });
});



export default authorRouter;
