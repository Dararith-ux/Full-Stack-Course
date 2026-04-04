import asyncHandler from 'express-async-handler';
import multer from 'multer';
import path from 'path';
// Multer setup for file uploads

// Upload route
export const singleFileUpload = asyncHandler(async (req, res) => {
    console.log(req.file);
    console.log(req.body);

    res.json({
        message: 'File uploaded successfully',
        file: req.file
    });
});

export const multipleFilesUpload = asyncHandler(async (req, res) => {
    console.log(req.files);
    console.log(req.body);

    res.json({
        message: 'Files uploaded successfully',
        files: req.files
    });
}) ;

export const uploadAny = asyncHandler(async (req, res) => {
    res.json({
        message: 'Files uploaded successfully',
        files: req.files
    });
});