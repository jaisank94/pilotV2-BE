const { findInteraction } = require("../../utils/query");
const { handleError, handleSuccess } = require("../../utils/reponses");
const Patient = require("../users/patients/patient.model");
const Report = require("./report.model");

addReport = async (data, response) => {
    try {
        const report = new Report(data.body);
        await report.save();

        await Patient.updateOne(
            { _id: data.body.patient },
            {
                $push: {
                    reports: {
                        $each: [report._id],
                        $position: 0
                    }
                }
            }
        );

        handleSuccess(response, 'Report Created', 201, report);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

getReportData = async (data, response) => {
    try {
        const reportData = await Report.findByIdAndUpdate(data.params.report_id, data.body, { new: true })
            .populate('patient medication_data.med_history.drug');

        let interactions = await findInteraction(reportData.medication_data.med_history);

        handleSuccess(response, 'Report Data', 200, { reportData, interactions });
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

updateReport = async (data, response) => {
    try {
        const reportData = await Report.findByIdAndUpdate(data.params.report_id, data.body, { new: true })
            .populate('patient', 'first_name last_name');
        let interactions = await findInteraction(reportData.medication_data.med_history);

        handleSuccess(response, 'Report Data', 200, { reportData, interactions });

    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { getReportData, addReport, updateReport };