const pool = require("../database/db");

const findUserByEmail = async (email) => {
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`, [email]
    );
    
    return result.rows[0];
};

const createUser = async (username, email, password) => {
    const result = await pool.query(
        `INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)RETURNING id, username, email, role`, [username, email, password]
    );
    
    return result.rows[0];
};

module.exports = { findUserByEmail, createUser };