const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Outfit = sequelize.define('Outfit', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    occasion: {
        type: DataTypes.ENUM('casual', 'formal', 'party', 'business', 'wedding'),
        allowNull: false
    },
    season: {
        type: DataTypes.ENUM('all', 'spring', 'summer', 'fall', 'winter'),
        allowNull: false
    },
    type: {
        type: DataTypes.ENUM('dress', 'suit', 'casual-wear', 'ethnic', 'sportswear'),
        allowNull: false
    },
    color: {
        type: DataTypes.ENUM('black', 'white', 'red', 'blue', 'green', 'multi', 'all'),
        allowNull: false
    },
    gender: {
        type: DataTypes.ENUM('women', 'men', 'unisex'),
        allowNull: false
    },
    image: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    products: {
        type: DataTypes.JSON,
        allowNull: true
    }
}, {
    tableName: 'outfits',
    timestamps: true
});

module.exports = Outfit;
