const jwt = require('jsonwebtoken');

const { jwtValues } = require('../config/environment');
const { handleError } = require('../utils/reponses');
const Auth = require('../components/auth/auth.model');

const userAuth = async (req, res, next) => {
    try {
        const token = req.header('Authorization').replace('Bearer ', '');
        const decoded = jwt.verify(token, jwtValues.jwtSecretKey);

        const user = await Auth.findById(decoded._id);

        if (!user)
            throw {
                status: 404,
                message: 'No user found'
            }

        req.user_id = user._id;
        next();
    } catch (error) {
        // console.log(error);
        handleError(res, error.message, error.status);
    }
}

module.exports = userAuth;