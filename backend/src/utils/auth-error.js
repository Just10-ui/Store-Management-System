// authentication objects and array object

const emailExistError = {
    field: 'email',
    code: 409,
    message: 'Email already exist.'
};

const emailNotAStringError = {
    field: 'email',
    code: 400,
    message: 'Invalid data type.'
};

const invalidEmailError = {
    field: 'email',
    code: 400,
    message: 'Invalid email address.'
};

module.exports = { emailExistError, emailNotAStringError, invalidEmailError };