// controllers/userController.js
const Order = require('../models/Order');
const Event = require('../models/Event');
const { Op } = require('sequelize'); // We need this for "Not Equal" logic

exports.getProfile = async (req, res) => {
    // 1. Check if user is logged in
    if (!req.session.userId) return res.redirect('/login');

    const currentUserId = req.session.userId;

    // 2. Fetch "Current Orders" (Pending or Cooking)
    // SQL: SELECT * FROM Orders WHERE userId = X AND status != 'sent'
    const currentOrders = await Order.findAll({
        where: {
            userId: currentUserId,
            status: { [Op.ne]: 'sent' } // [Op.ne] means "Not Equal"
        },
        order: [['createdAt', 'DESC']]
    });

    // 3. Fetch "Past Orders" (Sent)
    const pastOrders = await Order.findAll({
        where: {
            userId: currentUserId,
            status: 'sent'
        },
        order: [['createdAt', 'DESC']]
    });

    // 4. Fetch "My Events" (All of them)
    const myEvents = await Event.findAll({
        where: { userId: currentUserId },
        order: [['createdAt', 'DESC']]
    });

    // 5. Render the Profile Page
    res.render('profile', {
        pageTitle: 'My Profile',
        fullName: req.session.fullName,
        role: req.session.role,
        currentOrders: currentOrders,
        pastOrders: pastOrders,
        myEvents: myEvents
    });
};