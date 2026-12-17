const { DataTypes } = require('sequelize');
const sequelize = require('../db'); // ← изменили путь

const Movie = sequelize.define('Movie', {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  year: {
    type: DataTypes.INTEGER
  }
}, {
  timestamps: false
});

module.exports = Movie;