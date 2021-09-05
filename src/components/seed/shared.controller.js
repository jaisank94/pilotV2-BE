const express = require('express')

const router = new express.Router()

const Drug = require('./drug.model')
const Condition = require('./condition.model')
const { Therapy, Surgery } = require('./surgery.model')

//Get all drug
router.get('/api/all_drugs', async (req, res) => {

    try {

        let drugs = await Drug.find({
            brand_name: { $regex: '^' + req.query.search, $options: "i" },
        })
            .sort({ brand_name: 1 })
        // .limit(100)
        // .skip(parseInt(req.query.skip) * 100)

        res.send({ drugs })

    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

//Get all Conditions
router.get('/api/all_conditions', async (req, res) => {

    try {
        let conditions = await Condition.find().sort({ condition: 1 })

        res.send({ conditions })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

//Get all Surgeries
router.get('/api/all_surgery', async (req, res) => {

    try {
        let surgery = await Surgery.find().sort({ name: 1 })

        res.send({ surgery })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

//Get all Therapy
router.get('/api/all_therapy', async (req, res) => {

    try {
        let therapy = await Therapy.find().sort({ name: 1 })

        res.send({ therapy })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

module.exports = router
