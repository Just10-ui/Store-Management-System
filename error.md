1st error
Error: SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string

reason: process.env.DB_PASS returns undefined, I thought that just importing the dotenv to the server.js file should be enough which in fact was not.

solution I came up with: I imported the dotenv to the db.js file.
const path = require('node:path');

require('dotenv').config({
    path: path.join(__dirname, '../../.env')
});

2nd error
error: null value in column "password_hash" of relation "users" violates not-null constraint

reason: the password returns undefine

solution I came up with: upon debugging I found out that scrypt must be encapsulated with a Pomise and also used await to whereever your gonna import the function so it will return it correctly.