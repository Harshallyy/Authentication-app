const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/auth");


router.post("/signup", async (req, res) => {
  const { fullName, phone, gender, password, confirmPassword } = req.body;

  if (!fullName || !phone || !gender || !password || !confirmPassword) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  const existingUser = await User.findOne({ phone });
  if (existingUser) {
    return res.status(400).json({ message: "Phone already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    fullName,
    phone,
    gender,
    password: hashedPassword,
  });

  await user.save();

  res.json({ message: "Signup successful" });
});


router.post("/login", async (req, res) => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const user = await User.findOne({ phone });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ userId: user._id }, "secretkey", {
    expiresIn: "1h",
  });

  res.json({ message: "Login successful", token });
});


router.get("/profile", (req, res) => {
  res.json({ message: "Profile accessed" });
});


router.get("/profile", authMiddleware, (req, res) => {
    res.json({ message: "Profile accessed", userId: req.userId });
});


module.exports = router;
