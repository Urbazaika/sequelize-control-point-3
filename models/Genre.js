const { DataTypes } = require('sequelize');
const sequelize = require('../db'); // ← изменили путь

const Genre = sequelize.define('Genre', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  }
}, {
  timestamps: false
});

module.exports = Genre;