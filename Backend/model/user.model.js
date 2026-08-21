const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true // Aage-peeche ke extra spaces hata dega
    },
    email: {
        type: String,
        required: true,
        unique: true, // CRITICAL: Ek email se 2 account nahi banne dega + Login fast karega
        lowercase: true, // IMPORTANT: "User@Email.com" ko "user@email.com" me convert karega
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"] // Basic regex format check
    },
    password: {
        type: String,
        required: true
    },
    listing: [  // "Aditya ki saari listings kaunsi hain?"
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Listing", // Singular aur Exact Model Name
        },
    ],
    booking: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Booking", // Singular aur Exact Model Name
        },
    ],
}, { timestamps: true });

// Export karte waqt singular, Capitalized name use karein
module.exports = mongoose.model('User', userSchema);