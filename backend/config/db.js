const { Pool } = require('pg');
require('dotenv').config({ override: true });

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'advanced_crud',
  port: process.env.DB_PORT || 5432,
});

module.exports = pool;
