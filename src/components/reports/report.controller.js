const { handleError, handleSuccess } = require("../../utils/reponses");
const Report = require("./report.model");

getReportData = async (data, response) => {
    try {
        const reportData = await Report.findById(data.params.report_id);
        handleSuccess(response, 'Report Data', 200, reportData);
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}