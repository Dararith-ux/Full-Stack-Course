import config from '../../config/index.js';
import path from 'path';
import fs from 'fs';


async function uploadSingle(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
        res.status(201).json({
            success: true,
            message: 'Image uploaded successfully',
            data: {
                filename: req.file.filename,
                originalName: req.file.originalname,
                size: req.file.size,
                mimetype: req.file.mimetype,
                url: fileUrl,
                path: req.file.path
            }
        });
    }
    catch (error) {
        console.error('Error uploading file:', error);
        res.status(500).json({ message: 'Error uploading file', error });
    }
}

async function uploadMultiple(req, res) {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'No files uploaded' });
        }

        const filesData = req.files.map(file => ({
            filename: file.filename,
            originalName: file.originalname,
            size: file.size,
            mimetype: file.mimetype,
            url: `${req.protocol}://${req.get('host')}/uploads/${file.filename}`,
            path: file.path
        }));

        const legacy = req.path === '/multiple';
        res.status(201).json({
            success: true,
            message: `${filesData.length} images uploaded successfully`,
            ...(legacy ? { count: filesData.length, data: filesData } : { data: { count: filesData.length, files: filesData } })
        });
    }
    catch (error) {
        console.error('Error uploading files:', error);
        res.status(500).json({ message: 'Error uploading files', error });
    }
}


export { uploadSingle, uploadMultiple };

export async function deleteImage(req, res, next) {
    const { filename } = req.params;
    if (!/^[a-zA-Z0-9_.-]+$/.test(filename) || filename.startsWith('.')) {
        return res.status(400).json({ success: false, message: 'Invalid filename' });
    }
    for (const directory of [config.upload.path, path.join(config.upload.path, 'posts'), path.join(config.upload.path, 'users')]) {
        try {
            await fs.promises.unlink(path.join(directory, filename));
            return res.json({ success: true, message: 'File deleted successfully', filename });
        } catch (error) {
            if (error.code !== 'ENOENT') return next(error);
        }
    }
    res.status(404).json({ success: false, message: 'File not found' });
}
