const { createUser } = require("../models/auth-models");
const { registerUser, verifyUser } = require("../services/auth-service");
const JSON_HEADER = { 'Content-Type': 'application/json' };

// error message should show you what is wrong. beware of status code
const signup = async (req, res) => {
    try {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', async () => {
            try {

                const userData = JSON.parse(body);
                const { username, email, password, salt, hashedPassword} = await registerUser(userData);

                await createUser(username, email, hashedPassword);

                res.writeHead(201, JSON_HEADER);

                return res.end(JSON.stringify({
                    success: true,
                    message: 'User registered successfully',
                    username: username,
                    user_email: email,
                    user_password: password,
                    salt: salt,
                    password_hash:  hashedPassword
                }));

            } catch (error) {
                console.log(error);
                res.writeHead(error.cause.code, JSON_HEADER);

                return res.end(JSON.stringify({
                    error: error.message,
                    field: error.cause.field,
                    message: error.cause.message
                }));

            }
        });

    } catch (error) {
        console.error(error);

        res.writeHead(500, JSON_HEADER);

        return res.end(JSON.stringify({
            error: 'Server stopped running'
        }));
    };
};

const login = async (req, res) => {
    try {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', async () => {
            try {
                
                const userData = JSON.parse(body);
                const userLogin = await verifyUser(userData);

                res.writeHead(200, JSON_HEADER);
                return res.end(JSON.stringify({
                    success: true,
                    message: `Welcome back ${userLogin.username}`,
                    email: userLogin.email,
                    password: userLogin.password_hash
                }));

            } catch (error) {

                console.log(error);
                res.writeHead(error.cause.code, JSON_HEADER);

                return res.end(JSON.stringify({
                    error: error.message,
                    field: error.cause.field,
                    message: error.cause.message
                }));

            }
        });

    } catch (error) {

        console.log(error);
        res.writeHead(500, JSON_HEADER);

        return res.end(JSON.stringify({
            error: 'Server stopped running'
        }));

    };
};

module.exports = { signup, login };