
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const TokenBlacklist = require('../models/TokenBlacklist');

const register = async ({ name, email, password }) => {
    const existingUser = await User.findOne({
        where: { email }
    });

    if (existingUser) {
        throw new Error('Email already registered');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    return {
        id: user.id,
        name: user.name,
        email: user.email
    };
};

const login = async ({ email, password }) => {
    const user = await User.findOne({
        where: { email }
    });
    
    if (!user) {
        throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new Error('Invalid email or password');
    }

    const token = jwt.sign(
        { id: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    );

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        token
    };
};

const logout = async (token) => {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    await TokenBlacklist.findOrCreate({
        where: { token },
        defaults: {
            expiresAt: new Date(decoded.exp * 1000)
        }
    });
    return true;
};


module.exports = { register, login, logout };
