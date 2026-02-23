// controllers/adminController.js
const Event = require('../models/Event');
const Order = require('../models/Order');
const User = require('../models/User');
const FoodItem = require('../models/FoodItem');

// 1. Get Dashboard
exports.getAdminDashboard = async (req, res) => {
    // 1. Fetch Active Orders (Pending or Cooking)
    // We include the 'User' model so we can grab the fullName
    const activeOrders = await Order.findAll({
        where: { 
            status: ['pending', 'cooking'] // Fetch both pending and cooking
        },
        include: [{ 
            model: User, 
            attributes: ['fullName'] // Grab specific fields
        }],
        order: [['createdAt', 'ASC']] // Oldest first (FIFO)
    });

    // 2. Fetch Completed History (Delivered/Completed)
    const orderHistory = await Order.findAll({
        where: { status: 'completed' },
        include: [{ 
            model: User, 
            attributes: ['fullName'] 
        }],
        order: [['createdAt', 'DESC']], // Newest finished first
        limit: 10 // Only show last 10 to keep page clean
    });

    // 3. Fetch Pending Events (Keep your existing event logic here)
    const pendingEvents = await Event.findAll({ where: { status: 'pending' } });

    res.render('admin-dashboard', {
        fullName: req.session.fullName,
        pendingEvents: pendingEvents,
        kitchenOrders: activeOrders,  // The list for the kitchen
        history: orderHistory         // The list for the record books
    });
};

// 2. Update Event Status (Approve/Reject)
exports.postUpdateEvent = async (req, res) => {
    const { eventId, status } = req.body;
    
    await Event.update(
        { status: status },
        { where: { id: eventId } }
    );

    res.redirect('/admin');
};

// 3. Update Order Status (Cooking/Sent)
exports.postUpdateOrder = async (req, res) => {
    const { orderId, status } = req.body;

    await Order.update(
        { status: status },
        { where: { id: orderId } }
    );

    res.redirect('/admin');
};


// 4. Add New Food Item
exports.postAddFood = async (req, res) => {
    const { name, price, category, image } = req.body;

    await FoodItem.create({
        name,
        price,
        category,
        image: image || null // If empty, save as null
    });

    res.redirect('/home');
};

// 5. Delete Food Item
exports.postDeleteFood = async (req, res) => {
    const { foodId } = req.body;

    await FoodItem.destroy({
        where: { id: foodId }
    });

    res.redirect('/home');
};