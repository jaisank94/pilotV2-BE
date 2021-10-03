const { handleError, handleSuccess } = require("../../../utils/reponses");
const { registerUser } = require("../../auth/auth.controller");
const Practitioner = require("./practitioner.model");

addPractitioner = async (data, response) => {
    try {
        data.body.group = 6;
        const user = await registerUser(data);
        data.body['user_id'] = user._id;

        const practitioner = new Practitioner(data.body)
        await practitioner.save();

        handleSuccess(response, 'Practitioner Created', 201);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getPractitionerInfo = async (data, response) => {
    try {
        const practitioner = await Practitioner.findOneAndUpdate({ user_id: data.user_id }, { $set: { 'last_login': Date.now() } }, { new: true })
            .select('first_name last_name last_login group clinic phone dob user_id')
            .populate('user_id');

        handleSuccess(response, 'User data', 200, practitioner);

    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

updatePractitioner = async (data, response) => {
    try {
        const updatedPractitioner = await Practitioner.findByIdAndUpdate(data.params.practitioner_id, data.body, { new: true });
        handleSuccess(response, 'Practitioner updated', 200, updatedPractitioner);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getAllPractitioner = async (data, response) => {
    try {
        data.query.is_active = true;
        const practitioner = await Practitioner.find(data.query).select('first_name last_name last_login');
        handleSuccess(response, 'Practitioner list', 200, practitioner);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { addPractitioner, getPractitionerInfo, getAllPractitioner, updatePractitioner };
