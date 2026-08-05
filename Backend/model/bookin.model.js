const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    host: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Hamesha model ka naam exactly wahi dein jo User model me export kiya hai
        required: true,
        index: true // FAST QUERY: Host ki saari bookings jaldi fetch hongi
    },
    guest: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true // FAST QUERY: Guest (User) ki saari bookings jaldi fetch hongi
    },
    listing: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Listing",
        required: true,
        index: true // FAST QUERY: Is listing ki saari bookings jaldi dhoondhne ke liye
    },
    status: {
        type: String,
        enum: ["booked", "cancel"],
        default: "booked"
    },
    checkIn: {
        type: Date,
        required: true
    },
    checkOut: {
        type: Date,
        required: true,
        // Schema level validation: checkOut hamesha checkIn ke baad ka hona chahiye
        validate: {
            validator: function(value) {
                return this.checkIn < value;
            },
            message: "CheckOut date must be after CheckIn date"
        }
    },
    totalRent: {
        type: Number,
        required: true,
        min: [0, "Rent cannot be negative"] // Rent minus me nahi ho sakta
    }
}, { timestamps: true });

// Export karte waqt singular, Capitalized name use karein (Best Practice)
module.exports = mongoose.model("Booking", bookingSchema);