const express = require('express');
const router = new express.Router();
const multer = require('multer');

const userAuth = require('../../../middleware/user.auth');

const uploadConfig = multer({
    limits: { fileSize: 10000000 }
});
const AWS = require('aws-sdk');
const { awsKeys } = require("../../../config/environment");

// const s3 = new AWS.S3({
//     accessKeyId: awsKeys,
//     secretAccessKey: awsKeys.secret_key
// });

const { addClinic, updateClinic, getClinicInfo, getClinicData, deleteClinic } = require('./clinic.controller');
const Clinic = require('./clinic.model');
const { registerUser } = require('../../auth/auth.controller');
const { handleSuccess } = require('../../../utils/reponses');

router.get('/all', (req, res) => getAllClinic(req, res));
// router.post('/', uploadConfig.array('file'), (req, res) => addClinic(req, res));
router.get('/', userAuth, (req, res) => getClinicInfo(req, res));
router.get('/:clinic_id', (req, res) => getClinicData(req, res));
router.patch('/:clinic_id', uploadConfig.single('file'), (req, res) => updateClinic(req, res));
router.delete('/:clinic_id', (req, res) => deleteClinic(req, res));

const upload = multer({
    limits: { fileSize: 10000000 }
});

const s3 = new AWS.S3({
    accessKeyId: awsKeys.id,
    secretAccessKey: awsKeys.secret_key
});

router.post('/', upload.array('files'), async (req, res) => {
    try {

        req.body['group'] = 5;
        const user = await registerUser(req);
        req.body['user_id'] = user._id;

        let clinic = new Clinic(req.body);
        await clinic.save();
        for (let i = 0; i < req.files.length; i++) {
            const fileType = req.files[i].originalname.split('.').pop();
            const fileName = req.files[i].originalname.split(`.${fileType}`)[0];
            const params = {
                Bucket: `${awsKeys.bucket_name}/clinic/${clinic.name}`,
                Key: `${fileName}.${fileType}`,
                Body: req.files[i].buffer
            };

            const url = await s3.upload(params).promise();

            await Clinic.updateOne(
                { _id: clinic._id },
                {
                    logo: {
                        name: fileName,
                        url: url.Location
                    }
                }
            );
        }

        handleSuccess(res, 'Clinic added', 201, clinic);

    } catch (error) {
        res.status(500).send({ message: error.message })
    }
});

module.exports.clinicRouter = router;