const express = require('express');
const router = new express.Router();
const multer = require('multer');

const uploadConfig = multer({
    limits: { fileSize: 10000000 }
});

const { addClinic, updateClinic, getAllClinic, getClinicData, deleteClinic } = require('./clinic.controller');

// router.get('/', (req, res) => getAllClinic(req, res));
router.post('/', uploadConfig.array('file'), (req, res) => addClinic(req, res));
router.get('/:clinic_id', (req, res) => getClinicData(req, res));
router.patch('/:clinic_id', uploadConfig.single('file'), (req, res) => updateClinic(req, res));
router.delete('/:clinic_id', (req, res) => deleteClinic(req, res));

module.exports.clinicRouter = router;