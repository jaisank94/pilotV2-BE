const { Schema, model } = require('mongoose');
const jwt = require('jsonwebtoken')

const { group, jwtValues } = require('../../config/environment');

const authSchema = new Schema({
    email: {
        type: String,
        require: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    password: {
        type: String,
        require: true,
        trim: true,
        validate(value) {
            // let regex = new RegExp(/[a-zA-Z][0-9]|[0-9][a-zA-Z]/);
            if (value < 8)
                throw new Error('Password length must be more than 6');
            // if (!regex.test(value))
            //     throw new Error('Please enter at least 8 alphanumeric letters');
        }
    },
    group: {
        type: Number,
        min: 1,
        max: group.length,
        default: 1
    },
});

authSchema.methods.generateToken = async function () {
    const auth = this

    const token = jwt.sign({ _id: auth._id.toString() }, jwtValues.jwtSecretKey)

    return token
}

authSchema.methods.toJSON = function () {
    const auth = this

    const authObject = auth.toObject()
    delete authObject.password

    return authObject;
}

const Auth = model('User', authSchema);

module.exports = Auth;