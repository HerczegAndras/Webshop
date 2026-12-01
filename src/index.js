import config from './config/index.js';
import sequelize from './db/sequelize.js';

async function start() {
  try {
    await sequelize.authenticate();
    console.log('Sikeres adatbázis-kapcsolat.');
    console.log(`Webshop API fut a ${config.port} porton.`);
  } catch (err) {
    console.error('Hiba az indításkor:', err);
    process.exit(1);
  }
}

start();
