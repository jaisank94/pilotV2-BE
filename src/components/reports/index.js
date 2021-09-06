const express = require('express');
const { getReportData, addReport } = require('./report.controller');
const router = new express.Router();

router.post('/', (req, res) => addReport(req, res));
router.post('/:report_id', (req, res) => getReportData(req, res));

module.exports.reportRouter = router;