// routes/admin.js
const express = require('express');
const router = express.Router();
const { addUser, deleteUser, listUsers } = require('../controllers/AdminController');
const { auth, isAdmin } = require('../middleware/auth');

router.use(auth, isAdmin); // all routes below require admin

router.post('/add-user', addUser);
router.delete('/delete-user/:id', deleteUser);
router.get('/users', listUsers);

module.exports = router;
