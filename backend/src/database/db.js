const { Pool } = require("pg");
const path = require('node:path');

require('dotenv').config({
    path: path.join(__dirname, '../../.env')
});

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASS
});

module.exports = pool;