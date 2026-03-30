const express = require('express');
const passport = require('passport');
const { signup, login } = require('../controllers/authController');
const { signToken } = require('../utils/jwt');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);

// Google login
router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email']
}));

router.get('/google/callback',
  passport.authenticate('google', { session: false }),
  (req, res) => {
    const token = signToken(req.user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    });

    res.send('Google login successful');
  }
);

module.exports = router;