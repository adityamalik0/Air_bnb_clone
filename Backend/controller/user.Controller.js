const User = require('../model/user.model');

const getCurrentUser = async (req, res) => {
    try {
        // 'const' ka use karein aur .lean() lagayein for maximum read performance
        const user = await User.findById(req.userId)
            .select("-password")
            .populate(
                "listing", 
                "title image1 image2 image3 description rent category city landmark isBooked host rating"
            )
            .populate({
                path: "booking",
                populate: {
                    path: "listing",
                    select: "title image1 image2 image3 description rent category city landmark isBooked host rating"
                }
            })
            .lean(); // <-- Yeh aapki API ko bohot fast bana dega

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        
        return res.status(200).json(user);
    } catch (error) {
        console.error("getCurrentUser error:", error);
        return res.status(500).json({
            message: "Internal server error while fetching current user"
        });
    }
};

module.exports = getCurrentUser;