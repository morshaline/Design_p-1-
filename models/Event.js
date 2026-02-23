// models/Event.js
const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class Event extends Model {}

Event.init({
    eventName: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    department: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    eventDate: { 
        type: DataTypes.DATEONLY, 
        allowNull: false 
    },
    startTime: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    endTime: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    description: { 
        type: DataTypes.TEXT, 
        allowNull: false 
    },
    // NEW: Admin Approval Status
    status: {
        type: DataTypes.STRING,
        defaultValue: 'pending', // pending, approved, rejected
        allowNull: false
    },
    // NEW: Link to the User who booked it
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize, 
    modelName: 'event'
});

module.exports = Event;