const express = require('express');
const router = new express.Router();

const userAuth = require('../../../middleware/user.auth');
const { addPhysician, getPhysicianInfo, getAllPhysician, getPhysiciancData, updatePhysician, deactivatePhysician } = require('./physician.controller');

router.post('/', (req, res) => addPhysician(req, res));
router.get('/', userAuth, (req, res) => getPhysicianInfo(req, res));
router.get('/all', (req, res) => getAllPhysician(req, res));
router.get('/:physician_id', (req, res) => getPhysiciancData(req, res));
router.patch('/:physician_id', (req, res) => updatePhysician(req, res));
router.delete('/:physician_id', (req, res) => deactivatePhysician(req, res));

module.exports.physicianRouter = router;