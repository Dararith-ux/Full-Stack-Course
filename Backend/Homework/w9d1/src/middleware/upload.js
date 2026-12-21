import config from '../../config/index.js';
import fs from "fs";
import path from "path";
import multer from "multer";

// uploads dir

const uploadsDir = [config.upload.path, path.join(config.upload.path, 'users'), path.join(config.upload.path, 'posts')];

// check if uploads dir exists, if not create it
uploadsDir.forEach((dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// storage configuration for multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, config.upload.path);
    },
    filename: function (req, file, cb) {
        const sanitized = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');

        // Generate unique filename: fieldname-timestamp-random.ext
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(sanitized);
        const basename = path.basename(sanitized, ext);
        cb(null, basename + '-' + uniqueSuffix + ext);
    }
})

const filterFile = (req, file, cb) => {
    const types = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp' };
    if (types[path.extname(file.originalname).toLowerCase()] === file.mimetype && config.upload.types.includes(file.mimetype)) {
        return cb(null, true);
    } else {
        cb(Object.assign(new Error('Unsupported image type'), { status: 400 }));
    }
}

export const uploadSingleMiddleware = multer({ storage: storage, limits: { fileSize: config.upload.maxSize }, fileFilter: filterFile }).single('image')
const multiple = multer({ storage: storage, limits: { fileSize: config.upload.maxSize, files : 10 }, fileFilter: filterFile });
export const uploadMultipleMiddleware = multiple.array('images', 10);
export const legacyMultipleMiddleware = multiple.array('files', 10);
