const { handleSuccess, handleError, handleDuplicateError } = require("../../../utils/reponses");
const { registerUser } = require("../../auth/auth.controller");
const User = require("../../auth/auth.model");
const Pharmacist = require("./pharmacist.model");

addPharmacist = async (data, response) => {
    try {
        data.body['group'] = 3;
        const user = await registerUser(data);
        data.body['user_id'] = user._id;

        const pharmacist = new Pharmacist(data.body);
        await pharmacist.save();

        handleSuccess(response, 'Pharmacist Added', 201, pharmacist);

    } catch (error) {
        error.code == 11000 ? handleDuplicateError(response, error) : handleError(response, error.message, error.status);
    }
}

getPharmacistInfo = async (data, response) => {
    try {
        const pharmacist = await Pharmacist.findOneAndUpdate({ user_id: data.user_id }, { $set: { 'last_login': Date.now() } }, { new: true })
            .select('first_name last_name last_login group')
            .populate({
                path: 'last_patient.patient',
                select: 'first_name last_name',
            })
            .populate({
                path: 'last_patient.report',
                select: 'submitted createdAt time_outputs',
            });

        handleSuccess(response, 'User data', 200, pharmacist);

    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getPharmacistcData = async (data, response) => {
    try {
        const pharmacistData = await Pharmacist.findById(data.params.pharmacist_id).populate(data.query.data);
        handleSuccess(response, 'Pharmacist data', 200, pharmacistData[data.query.data]);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getAllPharmacist = async (data, response) => {
    try {
        data.query.is_active = true;
        const pharmacistList = await Pharmacist.find(data.query).select('first_name last_name dob last_login');
        handleSuccess(response, 'Pharmacist list', 200, pharmacistList);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

updatePharmacist = async (data, response) => {
    try {
        if (!data.body.email) {
            const updatedPharmacist = await Pharmacist.findByIdAndUpdate(data.params.pharmacist_id, data.body, { new: true });
            handleSuccess(response, 'Pharmacist updated', 200, updatedPharmacist);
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

deactivatePharmacist = async (data, response) => {
    try {
        if (data.query.is_delete) {
            const pharmacist = await Pharmacist.findByIdAndDelete(data.params.pharmacist_id);
            await User.findByIdAndDelete(pharmacist.user_id);
            handleSuccess(response, 'Pharmacist deleted', 204);
        }
        else {
            await Pharmacist.findByIdAndUpdate(data.params.pharmacist_id, { is_active: false });
            handleSuccess(response, 'Pharmacist deactivated', 200);
        }
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { addPharmacist, getPharmacistInfo, getPharmacistcData, getAllPharmacist, updatePharmacist, deactivatePharmacist };