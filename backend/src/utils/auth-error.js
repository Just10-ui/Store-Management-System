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

const InvalidPasswordError = {
    field: 'password',
    code: 400
};

const hashPasswordError = {
    field: 'password',
    code: 400
};

const emailDoesNotExitError = {
    field: 'email',
    code: 409,
    message: 'Email does not have an account.'
}

module.exports = { emailExistError, emailNotAStringError, invalidEmailError, InvalidPasswordError, hashPasswordError, emailDoesNotExitError };