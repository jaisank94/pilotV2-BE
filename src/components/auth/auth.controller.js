const { getUserData } = require("../../utils/functions");
const { handleSuccess, handleError } = require("../../utils/reponses");
const Auth = require("./auth.model")

loginUser = async (data, response) => {
    try {
        const user = await Auth.findOne({ email: data.body.email });

        if (!user)
            throw {
                status: 404,
                message: 'No user found.'
            };

        if (data.body.password != user.password)
            throw {
                status: 401,
                message: 'Please enter the correct password'
            };

        const token = await user.generateToken();
        handleSuccess(response, 'logged in', 200, { user, token });
    } catch (error) {
        handleError(response, error.message, error.status)
    }
}

registerUser = async (data) => {
    try {
        if (data.body.email && data.body.password && data.body.first_name) {
            const userData = getUserData(data);
            const user = new Auth(userData);
            await user.save();

            return user;
        }
        else {
            throw {
                status: 400,
                message: 'Missing Data'
            }
        }

    } catch (error) {
        throw error;
    }
}

module.exports = { loginUser, registerUser };