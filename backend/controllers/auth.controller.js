import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';

function tokenFor(user) {
  return jwt.sign({ id: user._id.toString(), email: user.email }, process.env.JWT_SECRET || 'development-secret', { expiresIn: '7d' });
}

export async function registerController(req, res, next) {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password || password.length < 6) return res.status(400).json({ success: false, message: 'Name, email, and a password of at least 6 characters are required.' });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: 'Email is already registered.' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
    return res.status(201).json({ success: true, token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { return next(error); }
}

export async function loginController(req, res, next) {
  try {
    const user = await User.findOne({ email: req.body?.email });
    if (!user || !(await bcrypt.compare(req.body?.password || '', user.password))) return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    return res.json({ success: true, token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { return next(error); }
}
