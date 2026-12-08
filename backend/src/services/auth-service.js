const { findUserByEmail } = require("../models/auth-models");
const { emailExistError, emailDoesNotExitError } = require("../utils/auth-error");
const hashPassword = require("../utils/hash-password");
const emailValidation = require("../validators/auth-email-validator");
const passwordValidation = require("../validators/auth-password-validator");

const registerUser = async (userData) => {
    const { email, password } = userData;
    const existingUser = await findUserByEmail(email);
    const isEmailValid = emailValidation(email);
    const isPasswordValid = passwordValidation(password);

    if (existingUser) {
        throw new Error('Email validation failed', {
            cause: emailExistError
        });
    };

    if (isEmailValid !== 'Valid email') {
        throw new Error('Email validation failed', {
            cause: isEmailValid
        });
    };

    if (isPasswordValid !== 'Valid password') {
        throw new Error('Password validation failed', {
            cause: isPasswordValid
        });
    };

    const { salt, hashedPassword } = await hashPassword(password);

    userData.salt = salt;
    userData.hashedPassword = hashedPassword;
    
    return userData;
};

const verifyUser = async (userData) => {
    const { email, password } = userData;
    const findUserWithEmail = await findUserByEmail(email);

    if (!findUserWithEmail) {
        throw new Error('Email validation failed', {
            cause: emailDoesNotExitError
        });
    };

    return findUserWithEmail;
}

module.exports = { registerUser, verifyUser };