const authRoutes = require("./auth-routes")

const router = (req, res, pathname) => {
    authRoutes(req, res, pathname);
};

module.exports = router;