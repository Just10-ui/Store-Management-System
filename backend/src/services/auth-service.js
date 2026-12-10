const { findUserByEmail } = require("../models/auth-models");
const { HTTP_CONFLICT, BAD_REQUEST } = require("../utils/error-message");
const validateEmail = require("../validators/email-validator");

const registerUser = async (userData) => {
    const { email, password } = userData;
    const emailExist = await findUserByEmail(email);
    const isValidEmail = validateEmail(email);

    if (emailExist) {
        HTTP_CONFLICT.field = 'Email';
        throw new Error('This email already has an account.', {
            cause: HTTP_CONFLICT
        });
    };

    if (!isValidEmail) {
        BAD_REQUEST.field = 'Email'
        throw new Error('Invalid email address.', {
            cause: BAD_REQUEST
        })
    }

    return userData;
};

module.exports = { registerUser };