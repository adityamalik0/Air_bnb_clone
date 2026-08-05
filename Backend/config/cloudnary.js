const { v2: cloudinary } = require('cloudinary');
const fs = require('fs').promises; // Non-blocking (async) file system module ka use karein

cloudinary.config({ 
    cloud_name: process.env.CLOUD_CLOUD_NAME, 
    api_key: process.env.CLOUD_API_KEY, 
    api_secret: process.env.CLOUD_API_SECRET
});

const uploadCloudinary = async (filepath) => {
    try {
        if (!filepath) {
            return null;
        }

        // Upload to Cloudinary
        const uploadResult = await cloudinary.uploader.upload(filepath, {
            folder: "airbnb_listings", // Optional: Cloudinary dashboard mein images organize rakhne ke liye
            resource_type: "auto"
        });

        // Asynchronously delete local file (Event Loop block nahi hoga)
        await fs.unlink(filepath);
        
        return uploadResult.secure_url;

    } catch (error) {
        console.error("Cloudinary Upload Error:", error);
        
        // Agar upload fail ho jaye, tab bhi local file ko asynchoronusly delete karein taaki storage full na ho
        if (filepath) {
            try {
                await fs.unlink(filepath);
            } catch (unlinkError) {
                console.error("Error deleting local file after upload failure:", unlinkError);
            }
        }
        
        // Controller ko batana zaroori hai ki upload fail hua hai, warna DB mein empty URL save ho jayega
        throw new Error("Image upload failed"); 
    }
};

module.exports = uploadCloudinary;