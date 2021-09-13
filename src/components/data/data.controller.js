const express = require('express')

const router = new express.Router()

const Drug = require('./drug.model')
const Condition = require('./condition.model')
const { Therapy, Surgery } = require('./surgery.model')
const { handleSuccess, handleError } = require('../../utils/reponses')

//Get all drug
router.get('/drugs', async (req, res) => {

    try {

        let drugs = await Drug.find().sort({ brand_name: 1 });
        // .limit(100)
        // .skip(parseInt(req.query.skip) * 100)

        handleSuccess(res, 'Drug list', 200, drugs);

    } catch (error) {
        handleError(res, error.message, error.status);
    }
})

//Get all Conditions
router.get('/conditions', async (req, res) => {

    try {
        let conditions = await Condition.find().sort({ condition: 1 });

        handleSuccess(res, 'Conditions list', 200, conditions);
    } catch (error) {
        handleError(res, error.message, error.status);
    }
})

//Get all Surgeries
router.get('/surgery', async (req, res) => {

    try {
        let surgery = await Surgery.find().sort({ name: 1 });

        handleSuccess(res, 'surgery list', 200, surgery);
    } catch (error) {
        handleError(res, error.message, error.status);
    }
})

//Get all Therapy
router.get('/therapy', async (req, res) => {

    try {
        let therapy = await Therapy.find().sort({ name: 1 });

        handleSuccess(res, 'therapy list', 200, therapy);
    } catch (error) {
        handleError(res, error.message, error.status);
    }
})

module.exports.dataRouter = router
