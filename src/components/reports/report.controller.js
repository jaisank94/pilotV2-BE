const htmlPdf = require('html-pdf');
const path = require('path');
const fs = require('fs');
const AdmZip = require('adm-zip');

const { findInteraction, returnDate } = require("../../utils/query");
const { handleError, handleSuccess } = require("../../utils/reponses");
const Patient = require("../users/patients/patient.model");
const Report = require("./report.model");
const htmlPage = require('../../utils/reportHtml');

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

downloadReportPdf = async (data, response) => {
    try {
        const reportData = await Report.findOne({ _id: data.params.report_id })
            .populate('medication_data.med_history.drug', '_id brand_name')
            .populate({
                path: 'patient',
                populate: {
                    path: 'clinic',
                    model: 'Clinic'
                }
            });

        const pdfOptions = {
            "border": {
                "bottom": "15px"
            },
            "header": {
                "contents": ""
            }
        };

        htmlPdf.create(htmlPage(reportData), pdfOptions)
            .toFile(`src/assets/reports/${reportData.patient.first_name} ${reportData.patient.last_name} ${returnDate(reportData.createdAt)}.pdf`,
                (err) => {
                    if (err) {
                        throw {
                            status: 400,
                            message: err.message
                        }
                    }

                    response.sendFile(`${reportData.patient.first_name} ${reportData.patient.last_name} ${returnDate(reportData.createdAt)}.pdf`, { root: path.join(__dirname, '../../assets/reports') });
                })
    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

downloadMultipleReports = async (data, response) => {
    try {
        const downloadName = "reports.zip";
        let pdfOptions = {
            "border": {
                "bottom": "15px"
            },
            "header": {
                "contents": ""
            }
        };
        const zip = new AdmZip();

        const usersReports = await Patient.find({
            _id: data.body.id
        }).populate({
            path: 'reports',
            populate: [
                {
                    path: 'medication_data.med_history.drug',
                    model: 'Drug'
                },
                {
                    path: 'patient',
                    model: 'Patient',
                    populate: {
                        path: 'clinic',
                        model: 'Clinic',
                        select: 'logo first_name'
                    }
                },
            ]
        }).select('first_name last_name reports');

        for (let userData of usersReports) {
            const folderName = `${userData.first_name} ${userData.last_name}`;
            if (userData.reports.length > 0) {
                for (let reportData of userData.reports) {
                    new Promise((resolve, reject) => {
                        htmlPdf.create(htmlPage(reportData), pdfOptions).toFile(`src/assets/reports/${folderName}/${folderName}/${returnDate(reportData.createdAt)}.pdf`,
                            (err) => {
                                if (err) {
                                    reject(err);
                                }
                                resolve(true);
                            });
                    }).then(data => {
                        zip.addLocalFolder(path.join(__dirname, `../../assets/reports/${folderName}`));
                    });
                }
            }
        }

        fs.writeFileSync(path.join(__dirname, `../../assets/reports/${downloadName}`), zip.toBuffer());

        handleSuccess(response, 'Report Data', 200, usersReports);

    } catch (error) {
        handleError(response, error.message, error.status);
    }
}

module.exports = { getReportData, addReport, updateReport, downloadReportPdf, downloadMultipleReports };