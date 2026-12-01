import sequelize from '../db/sequelize.js';
import '../models/index.js';

async function syncDatabase() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('Táblák sikeresen létrehozva / szinkronizálva.');
  } catch (err) {
    console.error('Hiba a szinkronizálás során:', err);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

syncDatabase();
