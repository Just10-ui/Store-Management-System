const passwordValidation = (password) => {
    const errors = [];

    if (password.length < 8) {
        errors.push('Password must be 8 characters long.');
    }

    if (!/\d/g.test(password)) {
        errors.push('Password must contain a number.');
    }

    if (!/[!@#$%^&*]/g.test(password)) {
        errors.push('Password must contain special character.');
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z]).*$/.test(password)) {
        errors.push('Password must contain uppercase and lowercase letters');
    }

    return errors;
};

module.exports = passwordValidation;