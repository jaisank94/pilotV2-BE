const express = require('express');
const router = new express.Router();

const { addPhysician, getPhysiciancData, updatePhysician, deactivatePhysician } = require('./physician.controller');

router.post('/', (req, res) => addPhysician(req, res));
router.get('/:physician_id', (req, res) => getPhysiciancData(req, res));
router.patch('/:physician_id', (req, res) => updatePhysician(req, res));
router.delete('/:physician_id', (req, res) => deactivatePhysician(req, res));

module.exports.physicianRouter = router;