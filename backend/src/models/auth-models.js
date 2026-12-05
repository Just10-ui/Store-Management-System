const pool = require("../database/db");

const findUserByEmail = async (email) => {
    console.log(email);
    console.log('before');
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`, [email]
    );
    console.log('after');
    return result.rows[0];
};

const createUser = async (userData) => {
    console.log('before');
    const { username, email, password } = userData;
    console.log(userData);
    const result = await pool.query(
        `INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3)RETURNING id, username, email, role`, [username, email, password]
    );
    console.log('after');
    return result.rows[0];
};

module.exports = { findUserByEmail, createUser };