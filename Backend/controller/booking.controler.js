const Booking = require('../model/bookin.model.js');
const Listing = require('../model/listing.model.js');
const User = require('../model/user.model.js');

// Create Booking
const createBooking = async (req, res) => {
  try {
    const { id } = req.params; // Listing ID
    const { checkIn, checkOut, totalRent } = req.body;

    // 1. Validate Dates Before DB Calls
    if (new Date(checkIn) >= new Date(checkOut)) {
      return res.status(400).json({ message: "Please select a valid checkIn/checkOut date" });
    }

    // 2. ATOMIC OPERATION: Find available listing and lock it simultaneously (Prevents Double Booking)
    const listing = await Listing.findOneAndUpdate(
      { _id: id, isBooked: false }, // Only find if it's NOT booked
      { isBooked: true, guest: req.userId }, // Immediately mark as booked
      { new: true }
    );

    if (!listing) {
      return res.status(400).json({ message: "Listing is not available or already booked" });
    }

    // 3. Create Booking
    const booking = await Booking.create({
      checkIn,
      checkOut,
      totalRent,
      host: listing.host,
      guest: req.userId,
      listing: listing._id,
    });

    // 4. Update User and Populate Data IN PARALLEL for Performance
    const [user] = await Promise.all([
      User.findByIdAndUpdate(
        req.userId,
        { $push: { booking: booking._id } },
        { new: true }
      ),
      booking.populate("host", "email"),
      booking.populate("listing")
    ]);

    if (!user) {
      // Rollback fallback (Optional but recommended in production)
      await Listing.findByIdAndUpdate(id, { isBooked: false, guest: null });
      await Booking.findByIdAndDelete(booking._id);
      return res.status(404).json({ message: "User not found, booking cancelled" });
    }

    return res.status(201).json(booking);

  } catch (error) {
    console.error("Booking creation error:", error);
    return res.status(500).json({ message: "Error while booking creation" });
  }
};


// Cancel Booking
const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params; // Listing ID

    // 1. Verify and Delete the EXACT active booking for this specific guest
    const deletedBooking = await Booking.findOneAndDelete({ 
      listing: id, 
      guest: req.userId // Security: Only the actual guest can cancel it
    });

    if (!deletedBooking) {
      return res.status(404).json({ message: "Active booking not found for this user" });
    }

    // 2. Update Listing and User IN PARALLEL for Performance
    await Promise.all([
      Listing.findByIdAndUpdate(id, {
        isBooked: false,
        guest: null
      }),
      User.findByIdAndUpdate(req.userId, {
        $pull: { booking: deletedBooking._id }
      })
    ]);

    return res.status(200).json({ message: "Booking cancelled successfully" });

  } catch (error) {
    console.error("Booking cancellation error:", error);
    return res.status(500).json({ message: "Error while cancelling booking" });
  }
};

module.exports = {
  createBooking,
  cancelBooking
};