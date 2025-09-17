const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');

const hashPassword = async (password: String) => {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
};

// Get the id of the user with the token
const getIdFromToken = async (token: String) => {
    try {
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
        return decoded._id;
    } catch (error: any) {
        return error;
    }
}

module.exports = {
    hashPassword,
    getIdFromToken
}