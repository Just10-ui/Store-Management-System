const { signup } = require("../controllers/auth-controller");

const authRoutes = (req, res, pathname) => {
    if (req.method === 'POST' && pathname === '/api/signup') signup(req, res);
};

module.exports = authRoutes;