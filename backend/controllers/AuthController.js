// controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function generateToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({success : false, message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ success : false, message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({success : false, message: 'Invalid credentials' });

    const token = generateToken(user);
    res.json({
      success : true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        position: user.position,
        role: user.role
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getProfile = async (req, res) => {
  // req.user is attached by auth middleware
  const u = req.user;
  res.json({
    user : {
    id: u._id,
    name: u.name,
    email: u.email,
    position: u.position,
    role: u.role,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt
    }
  });
};
