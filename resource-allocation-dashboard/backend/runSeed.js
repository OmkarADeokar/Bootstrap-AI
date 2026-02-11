const { sequelize } = require('./config/database');
const { seedDatabase } = require('./seeders/dataSeed');

async function run() {
  try {
    await sequelize.sync({ force: false });
    await seedDatabase();
    console.log('Seeding completed, closing database connection...');
    await sequelize.close();
    console.log('Done!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

run();
