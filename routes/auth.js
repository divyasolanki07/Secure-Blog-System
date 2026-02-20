const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Middleware to check if user is NOT logged in (for login/register pages)
const isGuest = (req, res, next) => {
    if (req.session.user) {
        return res.redirect('/');
    }
    next();
};

// GET Register Page
router.get('/register', isGuest, (req, res) => {
    res.render('register', { error: null });
});

// POST Register Logic
router.post('/register', isGuest, async (req, res) => {
    console.log('Inside POST /register');
    const { username, email, password } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.render('register', { error: 'Email already exists' });
        }
        user = new User({ username, email, password });
        await user.save();
        console.log('User saved successfully');
        req.session.user = user;
        res.redirect('/');
    } catch (err) {
        const fs = require('fs');
        fs.writeFileSync('error_log.txt', err.toString() + '\\n' + err.stack);
        console.log('Register Error:', err);
        res.render('register', { error: 'Server Error' });
    }
});

// GET Login Page
router.get('/login', isGuest, (req, res) => {
    res.render('login', { error: null });
});

// POST Login Logic
router.post('/login', isGuest, async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.render('login', { error: 'Invalid credentials' });
        }
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.render('login', { error: 'Invalid credentials' });
        }
        req.session.user = user;
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.render('login', { error: 'Server Error' });
    }
});

// Logout Logic
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/auth/login');
    });
});

module.exports = router;
