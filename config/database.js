// database.js
const { Sequelize } = require('sequelize');

// This connects to a file named 'cafeteria.sqlite'
// It's like opening a notebook where we will write everything.
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './cafeteria.sqlite', 
    logging: false // This keeps the console clean (hides techy noise)
});

module.exports = sequelize;