const router = require("express").Router();
const User = require("../models/User");

// Register User
router.post("/register", async (req, res) => {
  try {
    const existingUser = await User.findOne({
      email: req.body.email,
    });

    if (existingUser) {
      return res.json({
        message: "Email already registered",
      });
    }

    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
    });

    await user.save();

    res.json({
      message: "User Registered Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Login User
router.post("/login", async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    password: req.body.password,
  });

  if (!user) {
    return res.json({
      message: "Invalid Email or Password",
    });
  }

  res.json({
    message: "Login Successful",
    user,
  });
});

// Get All Users
router.get("/", async (req, res) => {
  const users = await User.find();

  res.json(users);
});

module.exports = router;
