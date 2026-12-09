const routes = require("./routes/routes");

const app = (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    routes(req, res, pathname);
};

module.exports = app;