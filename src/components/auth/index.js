const express = require('express');
const { loginUser } = require('./auth.controller');
const router = new express.Router();

router.post('/login', (req, res) => loginUser(req, res));

module.exports.authRouter = router;