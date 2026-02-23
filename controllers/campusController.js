// controllers/campusController.js
const Event = require('../models/Event');
const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');

// 1. Home Page (Menu + Sidebar)
exports.getHome = async (req, res) => {
    if (!req.session.userId) return res.redirect('/login');

    const upcomingEvents = await Event.findAll({
        where: { status: 'approved' },
        order: [['eventDate', 'ASC']],
        limit: 3
    });

    const allFood = await FoodItem.findAll();

    res.render('home', {
        fullName: req.session.fullName,
        events: upcomingEvents,
        role: req.session.role,
        menu: allFood
    });
};

// 2. Events Page
exports.getEvents = async (req, res) => {
    if (!req.session.userId) return res.redirect('/login');

    const eventsList = await Event.findAll({
        where: { status: 'approved' },
        order: [['eventDate', 'ASC']]
    });

    res.render('events', { events_list: eventsList });
};

// 3. Book Hall Page
exports.getBookHall = (req, res) => {
    if (!req.session.userId) return res.redirect('/login');
    res.render('book-hall', { error: null }); // Added error: null to prevent crash
};

// 4. Book Hall Logic
exports.postBookHall = async (req, res) => {
    const { eventName, department, eventDate, startTime, endTime, description } = req.body;
    const today = new Date().toISOString().split('T')[0];

    // Check Past Date
    if (eventDate < today) {
        return res.render('book-hall', { error: 'You cannot book a date in the past!' });
    }

    // Check Conflict
    const existingEvent = await Event.findOne({ where: { eventDate: eventDate } });
    if (existingEvent) {
        return res.render('book-hall', { error: 'Sorry, the Hall is already booked on this date.' });
    }

    // Save
    await Event.create({
        eventName,
        department,
        eventDate,
        startTime,
        endTime,
        description,
        userId: req.session.userId, // <--- This is the magic line
        status: 'pending'           // <--- Explicitly setting status
    });

    res.redirect('/events');
};

// 5. Place Order Logic
exports.postOrder = async (req, res) => {
    if (!req.session.userId) return res.redirect('/login');

    await Order.create({
        foodName: req.body.foodName,
        price: req.body.price,
        roomNumber: req.body.roomNumber,
        description: req.body.description,
        userId: req.session.userId
    });

    console.log(`✅ Order Placed by: ${req.session.fullName}`);
    res.redirect('/home');
};