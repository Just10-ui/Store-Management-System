const { randomBytes, scrypt } = require("node:crypto");
const { SERVER_ERROR } = require("./error-message");

const salt = randomBytes(16).toString('hex');

const hashPassword = (password) => {
    const hashingPassword = new Promise((resolve, reject) => {
        scrypt(password, salt, 64, (error, derivedKey) => {
            if (error) {
                SERVER_ERROR.field = 'Server';
                SERVER_ERROR.message = 'Server Stopped running'
                reject(new Error('Server error', {
                    cause: SERVER_ERROR
                }));
            };

            resolve(`${salt}:${derivedKey.toString('hex')}`);
        });
    });

    return hashingPassword;
};

module.exports = hashPassword;