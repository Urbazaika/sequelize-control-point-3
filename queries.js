const { Op } = require('sequelize');
const { Genre, Movie } = require('./models');
const sequelize = require('./db'); // ← добавили импорт sequelize

async function runQueries() {
  try {
    await sequelize.sync();
    console.log('✅ Подключение установлено\n');

    console.log('=== 1. Все жанры ===');
    const allGenres = await Genre.findAll();
    console.log(allGenres.map(g => g.name));
    console.log('');

    console.log('=== 2. Жанр по id = 1 ===');
    const genre = await Genre.findByPk(1);
    console.log(genre.toJSON());
    console.log('');

    console.log('=== 3. Фильмы после 2010 года ===');
    const recentMovies = await Movie.findAll({
      where: { year: { [Op.gte]: 2010 } }
    });
    console.log(recentMovies.map(m => `${m.title} (${m.year})`));
    console.log('');

    console.log('=== 4. Все фильмы с жанрами ===');
    const moviesWithGenres = await Movie.findAll({
      include: [{ model: Genre, as: 'genre' }]
    });
    console.log(moviesWithGenres.map(m => `${m.title} — ${m.genre.name}`));
    console.log('');

    console.log('=== 5. Добавляем новый фильм ===');
    const newMovie = await Movie.create({
      title: 'Дюна',
      year: 2021,
      genreId: 3
    });
    console.log('✅ Создан:', newMovie.toJSON());
    console.log('');

    console.log('=== Проверка: все фильмы с жанрами после добавления ===');
    const updatedMovies = await Movie.findAll({
      include: [{ model: Genre, as: 'genre' }]
    });
    console.log(updatedMovies.map(m => `${m.title} (${m.year}) — ${m.genre.name}`));

  } catch (error) {
    console.error('❌ Ошибка:', error);
  } finally {
    await sequelize.close();
    console.log('\n🔒 Соединение закрыто.');
  }
}

runQueries();