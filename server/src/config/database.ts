import { Sequelize } from 'sequelize-typescript';
import path from 'path';

// Import the database configuration used by Sequelize CLI
// This ensures we use the same config for both migrations and runtime
const dbConfig = require('./database.config.js');
const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

const sequelize = new Sequelize({
  database: config.database,
  dialect: config.dialect,
  host: config.host,
  port: config.port,
  username: config.username,
  password: config.password,
  models: [path.join(__dirname, '../models')],
  logging: config.logging,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

// Test connection
sequelize
  .authenticate()
  .then(() => {
    console.log('Connected to PostgreSQL database via Sequelize');
  })
  .catch((err) => {
    console.error('Unable to connect to the database:', err);
  });

export default sequelize;
