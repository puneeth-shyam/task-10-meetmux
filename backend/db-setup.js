const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ override: true });

async function setupDatabase() {
  const defaultClient = new Client({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'puneeth',
    database: 'postgres', // Connect to default db to create new one
    port: process.env.DB_PORT || 5432,
  });

  try {
    await defaultClient.connect();
    console.log('Connected to default postgres database.');
    
    // Check if database exists
    const res = await defaultClient.query("SELECT datname FROM pg_catalog.pg_database WHERE datname = 'advanced_crud'");
    if (res.rowCount === 0) {
      console.log('Creating advanced_crud database...');
      await defaultClient.query('CREATE DATABASE advanced_crud');
      console.log('Database created successfully!');
    } else {
      console.log('Database advanced_crud already exists.');
    }
  } catch (error) {
    console.error('Error creating database:', error);
    return;
  } finally {
    await defaultClient.end();
  }

  // Now connect to the new database and run schema + seed
  const appClient = new Client({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'puneeth',
    database: 'advanced_crud',
    port: process.env.DB_PORT || 5432,
  });

  try {
    await appClient.connect();
    console.log('Connected to advanced_crud database.');

    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const seedPath = path.join(__dirname, '../database/seed.sql');

    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    const seedSql = fs.readFileSync(seedPath, 'utf8');

    console.log('Running schema.sql...');
    await appClient.query(schemaSql);
    console.log('Schema created successfully.');

    console.log('Running seed.sql...');
    await appClient.query(seedSql);
    console.log('Data seeded successfully.');

  } catch (error) {
    console.error('Error running SQL scripts:', error);
  } finally {
    await appClient.end();
  }
}

setupDatabase();
