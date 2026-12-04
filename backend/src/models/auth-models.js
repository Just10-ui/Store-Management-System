const pool = require("../database/db");

const findUserByEmail = async (email) => {
    const result = await pool.query(
        'SELECT * FROM users WHERE email = $1', [email]
    );

    return result.rows;
};

module.exports = { findUserByEmail };