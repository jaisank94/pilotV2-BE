const { handleSuccess, handleError } = require("../../../utils/reponses");
const Patient = require("./patient.model");

const Pharmacist = require("../pharmacist/pharmacist.model");
const Clinic = require("../clinics/clinic.model");
const Pharmatech = require("../pharmacy techs/pharmatech.model");
const Physician = require("../physicians/physician.model");

getAllPatient = async (data, response) => {
    try {
        const patients = await Patient.find(data.query)
            // .populate('clinic pharmacist pharmatech physician', 'first_name last_name')
            .populate('reports', 'time_outputs opened_on updatedAt opened_by');
        handleSuccess(response, 'Patient List', 200, patients);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

registerPatient = async (data, response) => {
    try {
        const patient = new Patient(data.body);
        await patient.save();

        handleSuccess(response, 'Patient added', 201, patient);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getPatientData = async (data, response) => {
    try {
        const patientData = await Patient.findById(data.params.patient_id).populate('reports');

        handleSuccess(response, 'Patient Data', 200, patientData);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

updatePatient = async (data, response) => {
    try {
        const patient = await Patient.findByIdAndUpdate(data.params.patient_id, data.body, { new: true });
        handleSuccess(response, 'Patient Data updated', 200, patient);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

updateManyPatients = async (data, response) => {
    try {
        await Patient.updateMany(
            { _id: { $in: data.body.patient_id } },
            { $set: { ...data.body.change_data } }
        );
        handleSuccess(response, 'Patients Data updated', 200);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

deactivatePatient = async (data, response) => {
    try {
        // if (data.query.is_delete) {
        //     const patient = await Patient.findByIdAndDelete(data.params.patient_id);
        //     for (let index = 0; index < patient.clinic.length; index++) {
        //         await Clinic.findByIdAndUpdate(patient.clinic[index], { $pull: { patients: patient._id } });
        //     }
        //     for (let index = 0; index < patient.pharmacist.length; index++) {
        //         await Pharmacist.findByIdAndUpdate(patient.pharmacist[index], { $pull: { patients: patient._id } });
        //     }
        //     for (let index = 0; index < patient.pharmatech.length; index++) {
        //         await Pharmatech.findByIdAndUpdate(patient.pharmatech[index], { $pull: { patients: patient._id } });
        //     }
        //     for (let index = 0; index < patient.physician.length; index++) {
        //         await Physician.findByIdAndUpdate(patient.physician[index], { $pull: { patients: patient._id } });
        //     }
        //     await Report.deleteMany({ patient: patient._id });
        //     Pharmacist.deleteMany()
        //     handleSuccess(response, 'Patient deleted', 204);
        // }
        // else {
        await Patient.findByIdAndUpdate(data.params.patient_id, { is_active: false });
        handleSuccess(response, 'Patient deactivated', 200);
        // }
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { getAllPatient, registerPatient, getPatientData, updatePatient, deactivatePatient, updateManyPatients };