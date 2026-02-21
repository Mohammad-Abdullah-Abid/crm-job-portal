import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import User from '../models/User.js';
import RefreshToken from '../models/RefreshToken.js';
import {
  JWT_SECRET,
  JWT_EXPIRE,
  JWT_REFRESH_SECRET,
  JWT_REFRESH_EXPIRE,
} from '../config/jwt.js';

// Generate Access Token
const generateAccessToken = (id) => {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured');
  }
  return jwt.sign({ id }, JWT_SECRET, {
    expiresIn: JWT_EXPIRE,
  });
};

// Generate Refresh Token
const generateRefreshToken = () => {
  return crypto.randomBytes(40).toString('hex');
};

// Store Refresh Token in Database
const storeRefreshToken = async (userId, token) => {
  try {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days from now

    const refreshToken = await RefreshToken.create({
      token,
      user: userId,
      expiresAt,
    });

    return refreshToken;
  } catch (error) {
    console.error('❌ Error storing refresh token:', error);
    console.error('❌ Error name:', error.name);
    console.error('❌ Error code:', error.code);
    console.error('❌ Error message:', error.message);
    // Don't throw - allow registration/login to succeed even if token storage fails
    // The user can still use the access token
    console.warn('⚠️  Warning: Refresh token storage failed, but access token was generated');
    return null;
  }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: 'user', // Default role
    });

    if (user) {
      // Generate tokens
      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken();
      const storedToken = await storeRefreshToken(user._id, refreshToken);
      
      // If token storage failed, still return the tokens (user can use access token)
      if (!storedToken) {
        console.warn('⚠️  Refresh token not stored in DB, but returning tokens anyway');
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        accessToken,
        refreshToken,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('Registration Error:', error);
    console.error('Error Stack:', error.stack);
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: Object.values(error.errors).map(e => e.message).join(', ')
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    
    res.status(500).json({ 
      message: error.message || 'Server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for user
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      // Delete old refresh tokens for this user (optional: keep last N tokens)
      try {
        await RefreshToken.deleteMany({ user: user._id });
      } catch (deleteError) {
        console.warn('⚠️  Warning: Failed to delete old refresh tokens:', deleteError.message);
      }

      // Generate new tokens
      const accessToken = generateAccessToken(user._id);
      const refreshToken = generateRefreshToken();
      const storedToken = await storeRefreshToken(user._id, refreshToken);
      
      // If token storage failed, still return the tokens (user can use access token)
      if (!storedToken) {
        console.warn('⚠️  Refresh token not stored in DB, but returning tokens anyway');
      }

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        accessToken,
        refreshToken,
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login Error:', error);
    console.error('Error Stack:', error.stack);
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    res.status(500).json({ 
      message: error.message || 'Server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error('Registration Error:', error);
    console.error('Error Stack:', error.stack);
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: Object.values(error.errors).map(e => e.message).join(', ')
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    
    res.status(500).json({ 
      message: error.message || 'Server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
};

// @desc    Refresh access token
// @route   POST /api/auth/refresh
// @access  Public
export const refreshToken = async (req, res) => {
  try {
    const { refreshToken: token } = req.body;

    if (!token) {
      return res.status(400).json({ message: 'Refresh token is required' });
    }

    // Find refresh token in database
    const storedToken = await RefreshToken.findOne({ token }).populate('user');

    if (!storedToken) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }

    // Check if token is expired
    if (new Date() > storedToken.expiresAt) {
      await RefreshToken.deleteOne({ token });
      return res.status(403).json({ message: 'Refresh token expired' });
    }

    // Generate new access token
    const accessToken = generateAccessToken(storedToken.user._id);

    res.json({
      accessToken,
    });
  } catch (error) {
    console.error('Registration Error:', error);
    console.error('Error Stack:', error.stack);
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: Object.values(error.errors).map(e => e.message).join(', ')
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    
    res.status(500).json({ 
      message: error.message || 'Server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (req, res) => {
  try {
    const { refreshToken: token } = req.body;

    if (token) {
      // Delete the refresh token
      await RefreshToken.deleteOne({ token });
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Registration Error:', error);
    console.error('Error Stack:', error.stack);
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: Object.values(error.errors).map(e => e.message).join(', ')
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    
    res.status(500).json({ 
      message: error.message || 'Server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
};

// @desc    Logout from all devices
// @route   POST /api/auth/logout-all
// @access  Private
export const logoutAll = async (req, res) => {
  try {
    // Delete all refresh tokens for this user
    await RefreshToken.deleteMany({ user: req.user._id });

    res.json({ message: 'Logged out from all devices successfully' });
  } catch (error) {
    console.error('Registration Error:', error);
    console.error('Error Stack:', error.stack);
    console.error('Error Name:', error.name);
    console.error('Error Message:', error.message);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: Object.values(error.errors).map(e => e.message).join(', ')
      });
    }
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }
    
    res.status(500).json({ 
      message: error.message || 'Server error',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
};

