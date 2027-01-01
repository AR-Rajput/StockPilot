const User = require("../models/user");
const { createSecretToken } = require("../utils/secretToken");
const bcrypt = require("bcrypt");

// Cookie configuration
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 3 * 24 * 60 * 60 * 1000,
};

// SIGNUP
module.exports.signup = async (req, res) => {
  try {
    const { name, username, password } = req.body;

    // Validate fields
    if (!name || !username || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check existing username
    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    // Create user
    const user = await User.create({
      name,
      username,
      password,
    });

    // Generate JWT
    const token = createSecretToken(user._id);

    // Set cookie
    res.cookie("token", token, cookieOptions);

    // Exclude password from response
    const { password: hashedPassword, ...userData } = user.toObject();

    return res.status(201).json({
      message: "User registered successfully",
      success: true,
      user: userData,
    });
  } catch (error) {
    console.error("Signup error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Username already exists",
      });
    }

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// LOGIN
module.exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate fields
    if (!username || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Find user
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({
        message: "Incorrect username or password",
      });
    }

    // Compare password
    const auth = await bcrypt.compare(password, user.password);

    if (!auth) {
      return res.status(401).json({
        message: "Incorrect username or password",
      });
    }

    // Generate JWT
    const token = createSecretToken(user._id);

    // Set cookie
    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      message: "User logged in successfully",
      success: true,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify user.",
    });
  }
};


module.exports.logout = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });

  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};

