const { createServer } = require('node:http');
const app = require('./app');
const path = require('node:path');

require('dotenv').config({
    path: path.join(__dirname, '../.env')
});

const PORT = process.env.PORT;
const server = createServer(app);

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});