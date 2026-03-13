import express from 'express';
import Book from '../models/Book.js';
import expressAsyncHandler from 'express-async-handler';
const bookRouter = express.Router();
//create

bookRouter.post('/', expressAsyncHandler(async (req, res) => {
    const book = new Book(req.body);
    const createdBook = await book.save();
    res.status(201).json(createdBook);
}));

// read
bookRouter.get('/', expressAsyncHandler(async (req, res) => {
    const books = await Book.find({});
    res.status(200).json({
        success: true,
        data: books,
    });
}));
// read a single book
bookRouter.get('/:id', expressAsyncHandler(async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (book) {
        res.status(200).json({
            success: true,
            data: book,
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Book not found',
        });
    }
}));

// update
bookRouter.put('/:id', expressAsyncHandler(async (req, res) => {
    const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );
    if (book) {
        res.json({
            success: true,
            data: book,
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Book not found',
        });
    }
}));

// delete
bookRouter.delete('/:id', expressAsyncHandler(async (req, res) => {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (book) {
        res.status(200).json({
            success: true,
            message: 'Book removed',
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Book not found',
        });
    }
}));

export default bookRouter;