const { handleSuccess, handleError, handleDuplicateError } = require("../../../utils/reponses");
const { registerUser } = require("../../auth/auth.controller");
const User = require("../../auth/auth.model");
const Physician = require("./physician.model");

addPhysician = async (data, response) => {
    try {
        data.body['group'] = 4;
        const user = await registerUser(data);
        data.body['user_id'] = user._id;

        const physician = new Physician(data.body);
        await physician.save();

        handleSuccess(response, 'Physician Added', 201, physician);

    } catch (error) {
        error.code == 11000 ? handleDuplicateError(response, error) : handleError(response, error.message, error.status);
    }
}

getPhysicianInfo = async (data, response) => {
    try {
        const physician = await Physician.findOneAndUpdate({ user_id: data.user_id }, { $set: { 'last_login': Date.now() } }, { new: true })
            .select('first_name last_name last_login group')
            .populate({
                path: 'last_patient.patient',
                select: 'first_name last_name',
            })
            .populate({
                path: 'last_patient.report',
                select: 'submitted createdAt time_outputs',
            });

        handleSuccess(response, 'User data', 200, physician);

    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getPhysiciancData = async (data, response) => {
    try {
        const physicianData = await Physician.findById(data.params.physician_id).populate(data.query.data);
        handleSuccess(response, 'Physician data', 200, physicianData);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getAllPhysician = async (data, response) => {
    try {
        data.query.is_active = true;
        const physicianList = await Physician.find(data.query).select('first_name last_name dob last_login');
        handleSuccess(response, 'Pharmacist list', 200, physicianList);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

updatePhysician = async (data, response) => {
    try {
        if (!data.body.email) {
            const updatedPhysician = await Physician.findByIdAndUpdate(data.params.physician_id, data.body, { new: true });
            handleSuccess(response, 'Physician updated', 200, updatedPhysician);
        }
        else {
            throw {
                status: 400,
                message: "You can't change your email. Please connect to admin to change it."
            }
        }
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

deactivatePhysician = async (data, response) => {
    try {
        if (data.query.is_delete) {
            const physician = await Physician.findByIdAndDelete(data.params.physician_id);
            await User.findByIdAndDelete(physician.user_id);
            handleSuccess(response, 'Physician deleted', 204);
        }
        else {
            await Physician.findByIdAndUpdate(data.params.physician_id, { is_active: false });
            handleSuccess(response, 'Physician deactivated', 200);
        }
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { addPhysician, getPhysicianInfo, getPhysiciancData, getAllPhysician, updatePhysician, deactivatePhysician };