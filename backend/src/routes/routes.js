const authRoutes = require("./auth-routes");

const routes = (req, res, pathname) => {
    authRoutes(req, res, pathname);
};

module.exports = routes;