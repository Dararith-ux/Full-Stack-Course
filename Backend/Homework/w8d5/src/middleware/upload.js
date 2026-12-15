import fs from "fs";
import path from "path";
import multer from "multer";

// uploads dir

const uploadsDir = ['./uploads', './uploads/users', './uploads/posts'];

// check if uploads dir exists, if not create it
uploadsDir.forEach((dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// storage configuration for multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath = 'uploads'

        if (req.baseUrl.includes('users') || (req.originalUrl.includes('users'))) {
            uploadPath = 'uploads/users';
        }
        if (req.baseUrl.includes('posts') || (req.originalUrl.includes('posts'))) {
            uploadPath = 'uploads/posts';
        }
        cb(null, uploadPath);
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
    const allowedExtension = /jpeg|jpg|png|gif|webp$/;

    const extname = allowedExtension.test(path.extname(file.originalname).toLowerCase());

    const mimetype = allowedExtension.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Only images are allowed'));
    }
}

export const uploadSingleMiddleware = multer({ storage: storage, limit: { fileSize: 5 * 1024 * 1024 }, fileFilter: filterFile }).single('image')
export const uploadMultipleMiddleware = multer({ storage: storage, limit: { fileSize: 5 * 1024 * 1024, files : 10 }, fileFilter: filterFile }).array('files', 10)
