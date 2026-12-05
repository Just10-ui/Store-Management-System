const { findUserByEmail, createUser } = require("../models/auth-models");
const { emailExistError } = require("../utils/auth-error");

const registerUser = async (userData) => {
    const { email, password } = userData;
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        throw new Error('Email validation failed', {
            cause: emailExistError
        });
    };

    createUser(userData);
    
    return userData;
};

module.exports = { registerUser };