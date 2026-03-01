const User = require("../models/User");
const generateToken = require("../utils/generateToken");

// ================= REGISTER USER =================
const registerUser = async (req, res, next) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if email already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      username,
      email,
      password, // should be hashed in model
      role: role || "guest",
    });

    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });

  } catch (error) {
    next(error);
  }
};


// ================= LOGIN USER =================
const loginUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // allow login by username OR email
    let user = await User.findOne({ username });

    if (!user) {
      user = await User.findOne({ email: username });
    }

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid username or password" });
    }

  } catch (error) {
    next(error);
  }
};


// ================= GET LOGGED-IN USER =================
const getMe = async (req, res) => {
  res.json(req.user);
};


module.exports = {
  registerUser,
  loginUser,
  getMe,
};