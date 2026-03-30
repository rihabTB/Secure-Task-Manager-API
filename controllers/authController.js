const bcrypt = require('bcryptjs');
const User = require('../models/userModel');
const { signToken } = require('../utils/jwt');

exports.signup = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.create({ email, password });
  const token = signToken(user._id);

  res.status(201).json({ token });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = signToken(user._id);

  res.cookie('token', token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax'
  });

  res.json({ token });
};