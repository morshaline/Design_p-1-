// controllers/authController.js
const User = require('../models/User');
const Order = require('../models/Order'); 
const Event = require('../models/Event');
const moment = require('moment');

// --- GET Pages ---
exports.getLogin = (req, res) => {
    res.render('login', { error: null });
};

exports.getSignup = (req, res) => {
    res.render('signup', { error: null });
};

// --- POST Logic ---
exports.postLogin = async (req, res) => {
    const { universityId, password } = req.body;

    try {
        const user = await User.findOne({ 
            where: { universityId: universityId, password: password } 
        });

        if (user) {
            // Save session
            req.session.userId = user.id;
            req.session.role = user.role;
            req.session.fullName = user.fullName;
            res.redirect('/home');
        } else {
            res.render('login', { error: 'Invalid ID or Password' });
        }
    } catch (error) {
        console.log(error);
        res.render('login', { error: 'Something went wrong' });
    }
};

exports.postSignup = async (req, res) => {
    try {
        await User.create({
            fullName: req.body.fullName,
            universityId: req.body.universityId,
            password: req.body.password,
            role: req.body.role
        });
        res.redirect('/login');
    } catch (error) {
        console.log(error);
        res.render('signup', { error: 'Error: This ID is already registered.' });
    }
};

// --- GET Profile (The Fix) ---
exports.getProfile = async (req, res) => {
    // 1. Check if user is logged in
    if (!req.session.userId) {
        return res.redirect('/login');
    }

    try {
        const user = await User.findByPk(req.session.userId);

        // 2. Fetch ONLY Active Orders (Pending or Cooking)
        const activeOrders = await Order.findAll({
            where: { 
                userId: req.session.userId,
                status: ['pending', 'cooking'] // 👈 Crucial: Only pending/cooking go here!
            },
            order: [['createdAt', 'DESC']] // Newest first
        });

        // 3. Fetch ONLY Completed History (Completed or Cancelled)
        const orderHistory = await Order.findAll({
            where: { 
                userId: req.session.userId,
                status: ['completed', 'cancelled'] // 👈 Crucial: Only finished orders go here!
            },
            order: [['updatedAt', 'DESC']] // Sort by when they were finished
        });

        // 4. Fetch User's Events
        const myEvents = await Event.findAll({
            where: { userId: req.session.userId }
        });

        // 5. Render the Profile Page with DISTINCT lists
        res.render('profile', {
            fullName: user.fullName,  // Pass fullName for the welcome message
            role: user.role,          // Pass role for the tabs
            currentOrders: activeOrders, // ✅ Maps to your EJS "currentOrders"
            pastOrders: orderHistory,   // ✅ Maps to your EJS "pastOrders"
            myEvents: myEvents,
            moment: require('moment')    // Pass moment so EJS doesn't crash
        });

    } catch (error) {
        console.log("❌ Error loading profile:", error);
        res.redirect('/home');
    }
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
};