const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 1. Auto-create folder if it doesn't exist (Prevents crashing)
const uploadDir = path.join(__dirname, "../publicPic");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Original naam mein se spaces hata kar '-' laga dein, taaki URL issues na aayein
        const safeOriginalName = file.originalname.replace(/\s+/g, '-');
        cb(null, Date.now() + "_" + safeOriginalName);
    }
});

// 2. File Filter: Sirf images (jpeg, png, webp etc.) ko allow karein
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true); // File accept karo
    } else {
        cb(new Error('Invalid file type! Only images are allowed.'), false); // File reject karo
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 3. Size Limit: Max 5MB per image
    }
});

module.exports = upload;