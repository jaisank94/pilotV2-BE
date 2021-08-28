const { handleSuccess, handleError, handleDuplicateError } = require("../../../utils/reponses");
const { registerUser } = require("../../auth/auth.controller");
const User = require("../../auth/auth.model");
const Pharmatech = require("./pharmatech.model");

addPharmatech = async (data, response) => {
    try {
        data.body['group'] = 3;
        const user = await registerUser(data);
        data.body['user_id'] = user._id;

        const pharmatech = new Pharmatech(data.body);
        await pharmatech.save();

        handleSuccess(response, 'Pharmacy technician Added', 201, pharmatech);

    } catch (error) {
        error.code == 11000 ? handleDuplicateError(response, error) : handleError(response, error.message, error.status);
    }
}

getPharmatechcData = async (data, response) => {
    try {
        const pharmatechData = await Pharmatech.findById(data.params.pharmatech_id).populate(data.query.data);
        handleSuccess(response, 'Pharmacy technician data', 200, pharmatechData);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

updatePharmatech = async (data, response) => {
    try {
        if (!data.body.email) {
            const updatedPharmatech = await Pharmatech.findByIdAndUpdate(data.params.pharmatech_id, data.body, { new: true });
            handleSuccess(response, 'Pharmacy technician updated', 200, updatedPharmatech);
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

deactivatePharmatech = async (data, response) => {
    try {
        if (data.query.is_delete) {
            const pharmatech = await Pharmatech.findByIdAndDelete(data.params.pharmatech_id);
            await User.findByIdAndDelete(pharmatech.user_id);
            handleSuccess(response, 'Pharmacy technician deleted', 204);
        }
        else {
            await Pharmatech.findByIdAndUpdate(data.params.pharmatech_id, { is_active: false });
            handleSuccess(response, 'Pharmacy technician deactivated', 200);
        }
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { addPharmatech, getPharmatechcData, updatePharmatech, deactivatePharmatech };