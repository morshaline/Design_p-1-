// middleware/authMiddleware.js

exports.isAdmin = (req, res, next) => {
    // 1. Is the user logged in?
    if (!req.session.userId) {
        return res.redirect('/login');
    }

    // 2. Is the user an Admin?
    if (req.session.role !== 'Admin') {
        // If not, kick them back to home
        return res.redirect('/home');
    }

    // 3. If yes, let them pass!
    next();
};