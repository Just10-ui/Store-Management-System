const { findUserByEmail, createUser } = require("../models/auth-models");
const { emailExistError } = require("../utils/auth-error");
const emailValidation = require("../validators/auth-email-validator");

const registerUser = async (userData) => {
    const { username, email, password } = userData;
    const existingUser = await findUserByEmail(email);
    const isEmailValid = emailValidation(email);

    if (existingUser) {
        throw new Error('Email validation failed', {
            cause: emailExistError
        });
    };

    if (isEmailValid) {
        throw new Error('Email validation failed', {
            cause: isEmailValid
        });
    };

    createUser(username, email, password);
    
    return userData;
};

module.exports = { registerUser };