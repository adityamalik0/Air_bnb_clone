const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true // Extra spaces automatically hata dega
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Hamesha exact model name use karein
        required: true,
        index: true // FAST QUERY: "My Listings" page ke liye
    },
    guest: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    image1: {
        type: String,
        required: true
    },
    image2: {
        type: String,
        required: true
    },
    image3: {
        type: String,
        required: true
    },
    rent: {
        type: Number,
        required: true,
        min: [0, "Rent cannot be negative"] // Safety check
    },
    city: {
        type: String,
        required: true,
        trim: true,
        index: true // FAST QUERY: City filter ke liye
    },
    landmark: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        index: true // FAST QUERY: Category filter (Villa, PG, etc.) ke liye
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: 0
    },
    isBooked: {
        type: Boolean,
        default: false,
        index: true // FAST QUERY: Available rooms dhoondhne ke liye
    }
}, { timestamps: true });

// COMPOUND TEXT INDEX: Search bar ke liye MongoDB ka sabse powerful feature
// Yeh regex se 10x fast search karega
listingSchema.index({ title: 'text', city: 'text', landmark: 'text' });

// Export karte waqt singular, Capitalized name use karein
module.exports = mongoose.model("Listing", listingSchema);