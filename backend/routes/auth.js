// routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { login, getProfile } = require('../controllers/AuthController');
const { auth } = require('../middleware/auth');

// 👉 Login
router.post('/login', login);

// 👉 Get user profile
router.get('/me', auth, getProfile);

// ⭐ Register Admin (only allowed if NO admin exists)
router.post('/register-admin', async (req, res) => {
  try {
    const { name, email, password, position } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: 'name, email, password required' });

    const existingAdmin = await User.findOne({ role: "admin" });
    if (existingAdmin)
      return res.status(403).json({ message: 'Admin already exists — further admins cannot be registered' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      position: position || "Administrator",
      role: "admin"
    });

    res.status(201).json({ message: 'Admin registered successfully', admin: { id: admin._id, email: admin.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
