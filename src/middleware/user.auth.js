const jwt = require('jsonwebtoken');

const { jwtValues } = require('../config/environment');
const { handleError } = require('../utils/reponses');
const Auth = require('../components/auth/auth.model');

const userAuth = async (req, res, next) => {
    try {
        const header = req.header('Authorization') || '';
        const token = header.startsWith('Bearer ') ? header.slice(7) : '';
        if (!token)
            throw { status: 401, message: 'Authentication required' };

        let decoded;
        try {
            decoded = jwt.verify(token, jwtValues.jwtSecretKey);
        } catch (e) {
            throw { status: 401, message: 'Invalid or expired token' };
        }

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