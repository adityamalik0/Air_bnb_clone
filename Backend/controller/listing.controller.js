const uploadCloudinary = require('../config/cloudnary');
const Listing = require('../model/listing.model');
const User = require('../model/user.model');

const addListing = async (req, res) => {
  try {
    const host = req.userId;
    const { title, description, rent, city, landmark, category } = req.body;

    // Safety Check: Verify if files actually exist to prevent server crashes
    if (!req.files || !req.files.image1 || !req.files.image2 || !req.files.image3) {
      return res.status(400).json({ message: "All 3 images are required" });
    }

    // PARALLEL UPLOADS: Upload all 3 images at the exact same time
    const [res1, res2, res3] = await Promise.all([
      uploadCloudinary(req.files.image1[0].path),
      uploadCloudinary(req.files.image2[0].path),
      uploadCloudinary(req.files.image3[0].path)
    ]);

    // Handle Cloudinary response safely (whether it returns string or object)
    const image1 = typeof res1 === 'object' ? res1.secure_url : res1;
    const image2 = typeof res2 === 'object' ? res2.secure_url : res2;
    const image3 = typeof res3 === 'object' ? res3.secure_url : res3;

    // Create listing and update user concurrently
    const listing = await Listing.create({
      title, description, rent, city, landmark, category, image1, image2, image3, host
    });

    const user = await User.findByIdAndUpdate(
      host, 
      { $push: { listing: listing._id } }, 
      { new: true } // 'new' is the standard mongoose replacement for returnDocument
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(201).json(listing);
  } catch (error) {
    console.error("Add listing error:", error);
    return res.status(500).json({ message: "Internal server error while adding listing" });
  }
};


const getListing = async (req, res) => {
  try {
    // OPTIMIZATION: Added .limit(50) and .select() to prevent massive data transfer delays
    // We exclude heavy descriptions if they aren't needed on the homepage cards
    const listings = await Listing.find()
      .sort({ createdAt: -1 })
      .limit(50) 
      .select('title rent city landmark category image1 image2 image3 rating isBooked host');

    return res.status(200).json(listings);
  } catch (error) {
    return res.status(500).json({ message: `getlisting error ${error}` });
  }
};


const findlisting = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Populate host details to show host info on the listing page
    const listing = await Listing.findById(id).populate('host', 'name email');
    
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    return res.status(200).json(listing);
  } catch (error) {
    return res.status(500).json({ message: `findlisting error ${error}` });
  }
};


const updatelisting = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, rent, city, landmark, category } = req.body;

    const existingListing = await Listing.findById(id);
    if (!existingListing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    let image1 = existingListing.image1;
    let image2 = existingListing.image2;
    let image3 = existingListing.image3;

    // PARALLEL UPLOADS FOR UPDATES
    const uploadTasks = [];
    
    if (req.files) {
      if (req.files['image1']?.[0]) {
        uploadTasks.push(
          uploadCloudinary(req.files['image1'][0].path).then(res => image1 = typeof res === 'object' ? res.secure_url : res)
        );
      }
      if (req.files['image2']?.[0]) {
        uploadTasks.push(
          uploadCloudinary(req.files['image2'][0].path).then(res => image2 = typeof res === 'object' ? res.secure_url : res)
        );
      }
      if (req.files['image3']?.[0]) {
        uploadTasks.push(
          uploadCloudinary(req.files['image3'][0].path).then(res => image3 = typeof res === 'object' ? res.secure_url : res)
        );
      }
    }

    // Wait for all newly provided images to upload concurrently
    if (uploadTasks.length > 0) {
      await Promise.all(uploadTasks);
    }

    const updatedListing = await Listing.findByIdAndUpdate(
      id,
      {
        title: title || existingListing.title,
        description: description || existingListing.description,
        rent: rent || existingListing.rent,
        city: city || existingListing.city,
        landmark: landmark || existingListing.landmark,
        category: category || existingListing.category,
        image1, image2, image3
      },
      { new: true }
    );

    return res.status(200).json(updatedListing);
  } catch (error) {
    console.error("Backend controller error: ", error);
    return res.status(500).json({ message: `Update listing error: ${error.message}` });
  }
};


const deletingListing = async (req, res) => {
  try {
    const { id } = req.params;
    
    const listing = await Listing.findByIdAndDelete(id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    
    // Update user to remove listing reference
    await User.findByIdAndUpdate(
      listing.host,
      { $pull: { listing: listing._id } }
    );

    return res.status(200).json({ message: "Listing deleted" });
  } catch (error) {
    return res.status(500).json({ message: `Delete listing error: ${error.message}` });
  }
};


const ratingListing = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;
    
    const listing = await Listing.findById(id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }
    
    // Note: Usually ratings are averaged, but keeping your direct assignment logic
    listing.rating = Number(rating);
    await listing.save();
    
    return res.status(200).json({ message: "Rating updated successfully", rating: listing.rating });
  } catch (error) {
    return res.status(500).json({ message: `RatingListing error ${error}` });
  }
};


let search = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "Search query is required" });
    }

    // Added .limit(20) to prevent Regex from freezing the database on generic searches
    const listings = await Listing.find({
      $or: [
        { landmark: { $regex: query, $options: "i" } },
        { city: { $regex: query, $options: "i" } },
        { title: { $regex: query, $options: "i" } },
      ]
    }).limit(20).select('title rent city landmark image1 rating category');

    return res.status(200).json(listings);
  } catch (error) {
    console.error("Search error: ", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { addListing, getListing, findlisting, updatelisting, deletingListing, ratingListing, search };