// email validator test
function isEmailAddressValid(email) {
    const pattern = /^[^\s@]+@[^\s@]+$/;

    return pattern.test(email); 
};

console.log(isEmailAddressValid('email@address.com')); // true