const express = require('express');

const { getReportData, addReport, updateReport, downloadReportPdf } = require('./report.controller');
const router = new express.Router();

router.post('/', (req, res) => addReport(req, res));
router.post('/:report_id', (req, res) => getReportData(req, res));
router.patch('/:report_id', (req, res) => updateReport(req, res));
router.get('/pdf/:report_id', (req, res) => downloadReportPdf(req, res));

module.exports.reportRouter = router;