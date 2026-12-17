const Genre = require('./Genre');
const Movie = require('./Movie');

Genre.hasMany(Movie, { foreignKey: 'genreId', as: 'movies' });
Movie.belongsTo(Genre, { foreignKey: 'genreId', as: 'genre' });

module.exports = { Genre, Movie };