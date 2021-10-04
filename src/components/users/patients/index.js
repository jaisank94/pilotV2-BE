const express = require('express');
const router = new express.Router();
const multer = require('multer');
const AWS = require('aws-sdk');

const userAuth = require('../../../middleware/user.auth');
const { getAllPatient, registerPatient, getPatientData, updatePatient, updateManyPatients, deactivatePatient } = require('./patient.controller');
const { awsKeys } = require('../../../config/environment');
const Patient = require('./patient.model');
const { handleSuccess, handleError } = require('../../../utils/reponses');

const upload = multer({
    limits: { fileSize: 10000000 }
});

const s3 = new AWS.S3({
    accessKeyId: awsKeys.id,
    secretAccessKey: awsKeys.secret_key
});

router.get('/', userAuth, (req, res) => getAllPatient(req, res));
router.post('/', upload.array('files'), async (req, res) => {
    try {
        const patient = new Patient(req.body);
        await patient.save();

        for (let i = 0; i < req.files.length; i++) {
            const fileType = req.files[i].originalname.split('.').pop();
            const fileName = req.files[i].originalname.split(`.${fileType}`)[0];
            const params = {
                Bucket: `${awsKeys.bucket_name}/${patient.first_name} ${patient.last_name} ${patient._id}`,
                Key: req.files[i].originalname,
                Body: req.files[i].buffer
            };

            const url = await s3.upload(params).promise();

            await Patient.updateOne(
                { _id: patient._id },
                {
                    $push: {
                        files: {
                            name: fileName,
                            url: url.Location
                        }
                    }
                }
            );
        }

        handleSuccess(res, 'Patient added', 201, patient);
    } catch (error) {
        handleError(res, error.message, error.status);
    }
});
router.post('/reassign', (req, res) => updateManyPatients(req, res));
router.get('/:patient_id', (req, res) => getPatientData(req, res));
router.patch('/:patient_id', (req, res) => updatePatient(req, res));
router.delete('/:patient_id', (req, res) => deactivatePatient(req, res));

router.patch('/:patient_id/files', async (req, res) => {
    try {

        const patient = await Patient.findById(req.params.patient_id);

        for (let i = 0; i < req.files.length; i++) {
            const fileType = req.files[i].originalname.split('.').pop();
            const fileName = req.files[i].originalname.split(`.${fileType}`)[0];
            const params = {
                Bucket: `${awsKeys.bucket_name}/${patient.first_name} ${patient.last_name} ${patient._id}`,
                Key: req.files[i].originalname,
                Body: req.files[i].buffer
            };

            const url = await s3.upload(params).promise();

            await Patient.updateOne(
                { _id: req.params.patient_id },
                {
                    $push: {
                        files: {
                            name: fileName,
                            url: url.Location
                        }
                    }
                }
            );
        }

        handleSuccess(res, 'Patient added', 201, patient);
    } catch (error) {
        handleError(res, error.message, error.status);
    }
});

module.exports.patientRouter = router;