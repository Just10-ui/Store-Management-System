const { randomBytes, scrypt } = require("node:crypto");
const { hashPasswordError } = require("./auth-error");

const hashPassword = async (password) => {
    const salt = randomBytes(16).toString('hex');
    const hashedPassword = await new Promise((resolve, reject) => {
        scrypt(password, salt, 64, (err, derivedKey) => {
            if (err) {
                hashPasswordError.message = err;
                reject(hashPasswordError);
            };

            resolve(derivedKey.toString('hex'));
        });
    });

    return {
        salt: salt,
        hashedPassword: hashedPassword
    };
};

module.exports = hashPassword;