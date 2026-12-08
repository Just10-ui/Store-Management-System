const { InvalidPasswordError } = require("../utils/auth-error");

const passwordValidation = (password) => {
    const errors = [];
    const number = /\d/g;
    const specialCharacters = /[!@#$%^&*]/g;
    const hasUppercaseAndLowercase = /[a-z].*[A-Z]|[A-Z].*[a-z]/;

    if (typeof password !== 'string') {
        errors.push('Invalid password');
        InvalidPasswordError.message = errors;
        return InvalidPasswordError;
    };

    if (!hasUppercaseAndLowercase.test(password)) {
        errors.push('Password must contain uppercase and lowercase');
    };

    if (password.length < 8) {
        errors.push('Password must be at least 8 characters long');
    };

    if (!number.test(password)) {
        errors.push('Password must contain a number');
    };

    if (!specialCharacters.test(password)) {
        errors.push('Password must contain special characters');
    };

    if (errors.length !== 0) {
        InvalidPasswordError.message = errors;
        return InvalidPasswordError;
    } else {
        return 'Valid password';
    };
};

module.exports = passwordValidation;