import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcrypt';
import config from '../config/index.js';
import { sequelize, User, Product, Customer } from '../models/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const seedDataDir = path.resolve(__dirname, '../../seed-data');

async function loadJson(fileName) {
  const fullPath = path.join(seedDataDir, fileName);
  const raw = await fs.readFile(fullPath, 'utf-8');
  return JSON.parse(raw);
}

async function seed() {
  try {
    await sequelize.authenticate();

    const [usersData, productsData, customersData] = await Promise.all([
      loadJson('users.json'),
      loadJson('products.json'),
      loadJson('customers.json'),
    ]);

    let createdUsers = 0;
    for (const item of usersData) {
      const hashedPassword = await bcrypt.hash(item.password, config.bcryptRounds);
      const [, created] = await User.findOrCreate({
        where: { email: item.email },
        defaults: {
          name: item.name,
          email: item.email,
          password: hashedPassword,
          role: item.role ?? 'user',
        },
      });
      if (created) createdUsers += 1;
    }

    let createdProducts = 0;
    for (const item of productsData) {
      const [, created] = await Product.findOrCreate({
        where: { name: item.name },
        defaults: {
          name: item.name,
          price: item.price,
          stock: item.stock ?? 0,
          category: item.category ?? null,
          description: item.description ?? null,
        },
      });
      if (created) createdProducts += 1;
    }

    let createdCustomers = 0;
    for (const item of customersData) {
      const [, created] = await Customer.findOrCreate({
        where: { email: item.email },
        defaults: {
          name: item.name,
          email: item.email,
          phone: item.phone ?? null,
          city: item.city ?? null,
          address: item.address ?? null,
        },
      });
      if (created) createdCustomers += 1;
    }

    console.log('Seed befejezve. Újonnan létrehozott sorok:');
    console.log(`- users: ${createdUsers}`);
    console.log(`- products: ${createdProducts}`);
    console.log(`- customers: ${createdCustomers}`);
  } catch (err) {
    console.error('Hiba a seedelés során:', err);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

seed();