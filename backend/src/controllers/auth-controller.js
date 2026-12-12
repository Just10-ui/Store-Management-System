const { createUser } = require("../models/auth-models");
const { registerUser } = require("../services/auth-service");

const JSON_HEADER = { 'Content-Type': 'application/json' };

const signup = async (req, res) => {
    let body = '';

    req.on('data', chunk => {
        body += chunk;
    });

    req.on('end', async () => {
        try {
            const userData = JSON.parse(body);
            const { username, email, password } = await registerUser(userData);
            
            await createUser(userData);

            res.writeHead(201, JSON_HEADER);
            return res.end(JSON.stringify({
                success: 'User signed-up successfully',
                username: username,
                email: email,
                pasword: password
            }));
        } catch (error) {
            console.log(error);

            res.writeHead(error.cause.code || 500, JSON_HEADER);
            return res.end(JSON.stringify({
                field: error.cause.field || 'Server',
                error: error.message || 'Server error',
                message: error.cause.message || 'Server stopped running'
            }));
        }
    });
};

module.exports = { signup };