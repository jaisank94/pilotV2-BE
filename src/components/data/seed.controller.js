const express = require('express')

const router = new express.Router()

const Drug = require('./drug.model')
const Condition = require('./condition.model')
const { Surgery, Therapy } = require('./surgery.model')
const Interaction = require('./interaction.model')

const conditionData = require('../../data/conditions.json')
const drugsData = require('../../data/drugs.json')
const surgeryData = require('../../data/surgery.json')
const therapyData = require('../../data/therapy.json')
const interactionData = require('../../data/interaction.json')

//Seed Prod Patients
// router.post('/patients', async (req, res) => {
//     try {
//         await User.insertMany(prodUsers)

//         res.send({ message: 'Patients seeded successfully !' })
//     } catch (error) {
//         res.status(500).send({ message: error.message })
//     }
// })


//Seed Conditions
router.post('/conditions', async (req, res) => {
    try {
        await Condition.insertMany(conditionData)

        res.send({ message: 'Conditions seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

//Seed Drugs
router.post('/drugs', async (req, res) => {
    try {
        await Drug.insertMany(drugsData)

        res.send({ message: 'Drugs seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

//Seed Surgery
router.post('/surgery', async (req, res) => {
    try {
        await Surgery.insertMany(surgeryData)

        res.send({ message: 'Surgery seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

//Seed Therapy
router.post('/therapy', async (req, res) => {
    try {
        await Therapy.insertMany(therapyData)

        res.send({ message: 'Therapy seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

router.post('/interaction', async (req, res) => {
    try {
        await Interaction.insertMany(interactionData);

        res.send({ message: 'Interaction seeded successfully !' })

    } catch (error) {
        res.status(500).send({ message: error.message })
    }
})

// router.post('/users', async (req, res) => {
//     try {
//         await User.insertMany(userData);

//         res.send({ message: 'user data seeded successfully !' })

//     } catch (error) {
//         res.status(500).send({ message: error.message })
//     }
// })

// router.post('/reports', async (req, res) => {
//     try {
//         await Report.insertMany(reportsData);

//         res.send({ message: 'report data seeded successfully !' })

//     } catch (error) {
//         res.status(500).send({ message: error.message })
//     }
// })

//Insert data to all document
// router.post('/add_field', async (req, res) => {
//     try {
//         await User.updateMany({}, { $set: req.body }, { multi: true });

//         res.send({ message: 'field added' })
//     } catch (error) {
//         res.status(500).send({ message: error.message })
//     }
// })

module.exports.seedRouter = router