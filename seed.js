const { Genre, Movie } = require('./models');
const sequelize = require('./db'); 

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('✅ Таблицы синхронизированы\n');

    const genres = await Genre.bulkCreate([
      { name: 'Комедия' },
      { name: 'Драма' },
      { name: 'Фантастика' },
      { name: 'Боевик' }
    ]);
    console.log('✅ Жанры добавлены:', genres.map(g => g.name).join(', '));

    const movies = await Movie.bulkCreate([
      { title: 'Маска', year: 1994, genreId: genres[0].id },
      { title: 'Один дома', year: 1990, genreId: genres[0].id },
      { title: 'Побег из Шоушенка', year: 1994, genreId: genres[1].id },
      { title: 'Форрест Гамп', year: 1994, genreId: genres[1].id },
      { title: 'Интерстеллар', year: 2014, genreId: genres[2].id },
      { title: 'Матрица', year: 1999, genreId: genres[2].id },
      { title: 'Джон Уик', year: 2014, genreId: genres[3].id }
    ]);
    console.log('✅ Фильмы добавлены:', movies.length, 'шт.\n');

  } catch (error) {
    console.error('❌ Ошибка при заполнении:', error);
  } finally {
    await sequelize.close();
  }
}

seed();