const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const RecentSearch = sequelize.define('RecentSearch', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    searchQuery: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    filters: {
        type: DataTypes.JSON,
        allowNull: true
    }
}, {
    tableName: 'recent_searches',
    timestamps: true
});

module.exports = RecentSearch;
