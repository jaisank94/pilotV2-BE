const express = require('express');
const router = new express.Router();

const { addPharmatech, getPharmatechcData, updatePharmatech, deactivatePharmatech } = require('./pharmatech.controller');

router.post('/', (req, res) => addPharmatech(req, res));
router.get('/:pharmatech_id', (req, res) => getPharmatechcData(req, res));
router.patch('/:pharmatech_id', (req, res) => updatePharmatech(req, res));
router.delete('/:pharmatech_id', (req, res) => deactivatePharmatech(req, res));

module.exports.pharmatechRouter = router;