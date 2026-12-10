const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+$/.test(email);
};

module.exports = validateEmail;