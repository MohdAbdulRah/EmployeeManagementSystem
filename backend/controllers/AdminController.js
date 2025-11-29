// controllers/adminController.js
const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, position } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'name, email and password are required' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      password: hashed,
      position: position || 'Employee',
      role: 'user'
    });

    await user.save();

    res.status(201).json({
      message: 'User created',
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

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    // Prevent admin deleting themselves
    if (req.user._id.toString() === id)
      return res.status(400).json({ message: 'Admin cannot delete themselves' });

    const removed = await User.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'User deleted', id: removed._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
