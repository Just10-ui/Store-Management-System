// authentication objects and array object

const emailExistError = {
    field: 'email',
    code: 409,
    message: 'Email already exist.'
};

module.exports = { emailExistError };