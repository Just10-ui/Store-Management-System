const { signup, login } = require("../controllers/auth-controller");

const authRoutes = (req, res, pathname) => {
    if (req.method === 'POST' && pathname === '/api/signup') signup(req, res);
    if (req.method === 'POST' && pathname === '/api/login') login(req, res);
};

module.exports = authRoutes;