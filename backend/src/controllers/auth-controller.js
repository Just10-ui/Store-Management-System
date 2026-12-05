const { registerUser } = require("../services/auth-service");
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
                const user = await registerUser(userData);

                res.writeHead(201, JSON_HEADER);

                return res.end(JSON.stringify({
                    success: true,
                    message: 'User registered successfully',
                    new_user: user
                }));

            } catch (error) {
                console.error(error.cause);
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

module.exports = { signup };