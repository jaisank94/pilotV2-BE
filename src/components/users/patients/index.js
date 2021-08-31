const express = require('express');
const router = new express.Router();

const userAuth = require('../../../middleware/user.auth');
const { getAllPatient, registerPatient, getPatientData, updatePatient, deactivatePatient } = require('./patient.controller');

router.get('/', userAuth, (req, res) => getAllPatient(req, res));
// router.post('/', (req, res) => registerPatient(req, res));
router.get('/:patient_id', (req, res) => getPatientData(req, res));
router.patch('/:patient_id', (req, res) => updatePatient(req, res));
router.delete('/:patient_id', (req, res) => deactivatePatient(req, res));


router.post('/', async (req, res) => { });

module.exports.patientRouter = router;