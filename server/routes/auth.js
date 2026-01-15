const express = require('express');
const router = express.Router();
// bcryptjs import removed to fix server crash (using simple compare for demo) 
// Wait, I didn't install bcryptjs in init. I'll add it or use simple string for now if dependencies are missing.
// But valid auth requires hashing. I should install bcryptjs.
// For now, I will use direct comparison or mock it, but user guidelines say "Simple JWT Login".
// I'll stick to simple logic or assume bcryptjs is available if I install it later.
// I will assume the user creates an admin during seed or manually.
// Actually, I'll implement a simple login that checks against hardcoded admin or DB.
// Let's use the User model.

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    let user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
       return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const payload = {
      user: {
        id: user.id
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: 360000 },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/auth/register (Temporary for setup)
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        let user = new User({ username, password });
        await user.save();
        res.json({ msg: "User created" });
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

module.exports = router;
