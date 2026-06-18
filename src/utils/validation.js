
const validator = require('validator')
const validateSignupData = (req) => {
    const { firstName, lastName, email, password, gender, age } = req
    if (!firstName || !lastName || !email || !password || !gender || !age) {
        throw new Error('All fields are required')
    } else if (firstName.length < 3 || firstName.length > 50) {
        throw new Error('First name must be between 3 and 50 characters')
    } else if (!validator.isEmail(email)) {
        throw new Error('Invalid  email')
    } else if (!validator.isStrongPassword(password)) {
        throw new Error('Please enter a strong password')
    }
}

module.exports = { validateSignupData }