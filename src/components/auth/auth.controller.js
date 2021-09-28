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
        if (data.body.email && data.body.password) {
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

updateUser = async (data, response) => {
    try {
        if (!data.body.email) {
            await Auth.findByIdAndUpdate(data.user_id, data.body);
            handleSuccess(response, 'password updated', 200);
        } else {
            throw {
                status: 400,
                message: "You can't change your email. Please connect to admin to change it."
            }
        }
    } catch (error) {
        handleError(response, error.message, error.status)
    }
}

module.exports = { loginUser, registerUser, updateUser };