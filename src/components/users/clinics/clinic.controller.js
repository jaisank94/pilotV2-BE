const { handleSuccess, handleError, handleDuplicateError } = require("../../../utils/reponses");
const { registerUser } = require("../../auth/auth.controller");
const { uploadFile } = require("../shared/util");
const Clinic = require("./clinic.model");

addClinic = async (data, response) => {
    try {
        if (data.body.name) {
            // const user = await registerUser(data);
            // data.body['user_id'] = user._id;

            // const clinic = new Clinic(data.body);
            // await clinic.save();

            const bucket = `/clinic/${data.body.name}`;
            const logo = await uploadFile(bucket, data.files[0]);
            handleSuccess(response, 'Clinic Added', 201, logo);

        }
        else {
            throw {
                status: 400,
                message: 'Missing Data'
            }
        }
    } catch (error) {
        error.code == 11000 ? handleDuplicateError(response, error) : handleError(response, error.message, error.status);
    }
}

updateClinic = async (data, response) => {
    try {

        if (!data.body.email) {
            const bucket = `/clinic/${data.body.name}`;

            const logo = await uploadFile(bucket, data.file);

            const updatedClinic = await Clinic.findByIdAndUpdate(data.params.clinic_id, data.body, { new: true });
            handleSuccess(response, 'Clinic updated', 200, updatedClinic);
        }
        else {
            throw {
                status: 400,
                message: "You can't change your email. Please connect to admin to change it."
            }
        }

    } catch (error) {
        error.code == 11000 ? handleDuplicateError(response, error) : handleError(response, error.message, error.status);
    }
}

getAllClinic = async (data, response) => {
    try {
        // let searchQuery = {};
        // for (let query in data.query) {
        //     searchQuery[query] = { $regex: data.query[query], $options: "i" }
        // }

        const clinicList = await Clinic.find(data.query).select('first_name last_login');
        handleSuccess(response, 'Clinic list', 200, clinicList);
    } catch (error) {
        handleError(response, error.message, error.status, error);
    }
}

getClinicInfo = async (data, response) => {
    try {
        const clinic = await Clinic.findOneAndUpdate({ user_id: data.user_id }, { $set: { 'last_login': Date.now() } }, { new: true })
            .select('first_name last_login group')

        handleSuccess(response, 'User data', 200, clinic);

    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getClinicData = async (data, response) => {
    try {
        const clinicData = await Clinic.findById(data.params.clinic_id).populate(data.query.data);
        handleSuccess(response, 'Clinic data', 200, clinicData[data.query.data]);
    } catch (error) {
        handleError(response, error.message, error.status, error);
    }
}

deleteClinic = async (data, response) => {
    try {
        await Clinic.findByIdAndDelete(data.params.clinic_id);
        handleSuccess(response, 'Clinic deleted', 204);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { addClinic, getClinicInfo, updateClinic, getClinicData, deleteClinic };