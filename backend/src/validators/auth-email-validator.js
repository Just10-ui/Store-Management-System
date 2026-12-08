const { emailNotAStringError, invalidEmailError } = require("../utils/auth-error");

const emailValidation = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.com$/;
    
    if (typeof email !== 'string') {
        return emailNotAStringError;
    };

    if (!email.match(emailPattern)) {
        return invalidEmailError;
    };

    return 'Valid email';
};

module.exports = emailValidation;