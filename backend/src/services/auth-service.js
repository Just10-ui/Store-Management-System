const { findUserByEmail } = require("../models/auth-models");

const registerUser = async (userData) => {
    const { email, password } = userData;
    const emailExist = await findUserByEmail(email);

    if (emailExist) {
        throw new Error('Email validation failed');
    };

    return userData;
};

module.exports = { registerUser };