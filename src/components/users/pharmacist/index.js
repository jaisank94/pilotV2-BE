const express = require('express');
const router = new express.Router();

const userAuth = require('../../../middleware/user.auth');
const { addPharmacist, getPharmacistcData, updatePharmacist, deactivatePharmacist } = require('./pharmacist.controller');

router.post('/', userAuth, (req, res) => addPharmacist(req, res));
router.get('/:pharmacist_id', (req, res) => getPharmacistcData(req, res));
router.patch('/:pharmacist_id', (req, res) => updatePharmacist(req, res));
router.delete('/:pharmacist_id', (req, res) => deactivatePharmacist(req, res));

module.exports.pharmacistRouter = router;