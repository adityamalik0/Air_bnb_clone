const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        // Connection instance ko capture karna taaki host name check kar sakein
        const conn = await mongoose.connect(process.env.MONGODB_URL);
        
        console.log(`MongoDB Connected successfully at host: ${conn.connection.host}`);
    } catch (error) {
        // Actual error message log karein taaki debugging mein aasaani ho
        console.error(`MongoDB Connection Error: ${error.message}`);
        
        // Agar DB connect na ho, toh process ko kill kar dein (1 means failure)
        process.exit(1); 
    }
};

module.exports = connectDb;