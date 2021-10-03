const { handleError, handleSuccess } = require("../../../utils/reponses");
const { registerUser } = require("../../auth/auth.controller");
const Admin = require("./admin.model");

addAdmin = async (data, response) => {
    try {
        data.body.group = 7;
        const user = await registerUser(data);
        data.body['user_id'] = user._id;

        const admin = new Admin(data.body)
        await admin.save();

        handleSuccess(response, 'Admin Created', 201);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getAdminInfo = async (data, response) => {
    try {
        const admin = await Admin.findOneAndUpdate({ user_id: data.user_id }, { $set: { 'last_login': Date.now() } }, { new: true })
            .select('first_name last_name last_login group user_id')
            .populate('user_id');

        handleSuccess(response, 'User data', 200, admin);

    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { addAdmin, getAdminInfo };