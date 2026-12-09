const { registerUser } = require("../services/auth-service");

const JSON_HEADER = { 'Content-Type': 'application/json' };

const signup = async (req, res) => {
    try {

      let body = '';
      
      req.on('data', chunk => {
        body += chunk;
      });
      
      req.on('end', async () => {
        try {

            const userData = JSON.parse(body);
            const { username, email, password } = await registerUser(userData);

            res.writeHead(200, JSON_HEADER);

            return res.end(JSON.stringify({
                success: 'User signed up'
            }));

        } catch (error) {

            console.log(error);

            res.writeHead(409, JSON_HEADER);

            return res.end(JSON.stringify({
                error: 'email invalid'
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

module.exports = { signup };