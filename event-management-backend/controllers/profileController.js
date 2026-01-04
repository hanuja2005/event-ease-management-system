const User = require("../models/User");

exports.saveProfile = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, alternatePhone, tempAddress, permAddress, place } = req.body;

    // email must be unique
    let user = await User.findOne({ email });

    if (user) {
      // Update existing user
      user.firstName = firstName;
      user.lastName = lastName;
      user.phone = phone;
      user.alternatePhone = alternatePhone;
      user.tempAddress = tempAddress;
      user.permAddress = permAddress;
      user.place = place;
      await user.save();
    } else {
      // Create new user
      user = await User.create({
        firstName,
        lastName,
        email,
        phone,
        alternatePhone,
        tempAddress,
        permAddress,
        place,
      });
    }

    res.status(200).json({ message: "✅ Profile saved successfully", user });
  } catch (error) {
    console.error("❌ Error in saveProfile:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
