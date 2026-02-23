// models/FoodItem.js
const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class FoodItem extends Model {}

FoodItem.init({
    // 1. Name of the food
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    
    // 2. The Price (We use DECIMAL for money)
    price: {
        type: DataTypes.DECIMAL(10, 2), // 10 digits total, 2 decimals (e.g., 1000.50)
        allowNull: false
    },

    // 3. Category (Snack, Drink, Main Course)
    category: {
        type: DataTypes.STRING,
        allowNull: false
    },

    // 4. Image (We store the LINK to the image, not the image itself)
    image: {
        type: DataTypes.STRING,
        allowNull: true // It's okay if a food has no picture
    }

}, {
    sequelize,
    modelName: 'foodItem'
});

module.exports = FoodItem;