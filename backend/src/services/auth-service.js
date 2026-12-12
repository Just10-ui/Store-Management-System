const { findUserByEmail } = require("../models/auth-models");
const { HTTP_CONFLICT, BAD_REQUEST } = require("../utils/error-message");
const hashPassword = require("../utils/hashing-password");
const validateEmail = require("../validators/email-validator");
const passwordValidation = require("../validators/password-validator");

const registerUser = async (userData) => {
    const { email, password } = userData;
    const emailExist = await findUserByEmail(email);
    const isValidEmail = validateEmail(email);
    const validatePassword = passwordValidation(password);

    if (emailExist) {
        HTTP_CONFLICT.field = 'Email';
        HTTP_CONFLICT.message = 'This email already has an account.';
        throw new Error('Email validation failed', {
            cause: HTTP_CONFLICT
        });
    };

    if (!isValidEmail) {
        BAD_REQUEST.field = 'Email';
        BAD_REQUEST.message = 'Invalid Email Address';
        throw new Error('Email validation failed', {
            cause: BAD_REQUEST
        })
    }

    if (validatePassword.length !== 0) {
        BAD_REQUEST.field = 'Password';
        BAD_REQUEST.message = validatePassword;
        throw new Error('Password validation failed', {
            cause: BAD_REQUEST
        });
    }

    const hashedPassword = await hashPassword(password);

    userData.password = hashedPassword;

    return userData;
};

module.exports = { registerUser };