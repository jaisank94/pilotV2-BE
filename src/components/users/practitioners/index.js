const express = require('express');
const router = new express.Router();

const userAuth = require('../../../middleware/user.auth');
const { addPractitioner, getPractitionerInfo, getAllPractitioner } = require('./practitioner.controller');

router.post('/', (req, res) => addPractitioner(req, res));
router.get('/', userAuth, (req, res) => getPractitionerInfo(req, res));
router.get('/all', (req, res) => getAllPractitioner(req, res));

module.exports.practitionerRouter = router;