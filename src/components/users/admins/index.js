const express = require('express');
const userAuth = require('../../../middleware/user.auth');
const router = new express.Router();

const { addAdmin, getAdminInfo } = require('./admin.controller');

router.post('/', (req, res) => addAdmin(req, res));
router.get('/', userAuth, (req, res) => getAdminInfo(req, res));

module.exports.adminRouter = router;