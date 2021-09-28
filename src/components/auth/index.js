const express = require('express');
const router = new express.Router();

const userAuth = require('../../middleware/user.auth');
const { loginUser, updateUser } = require('./auth.controller');

router.post('/login', (req, res) => loginUser(req, res));
router.patch('/', userAuth, (req, res) => updateUser(req, res));

module.exports.authRouter = router;