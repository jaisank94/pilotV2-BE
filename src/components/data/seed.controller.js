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
const { handleError, handleSuccess } = require('../../utils/reponses')

// const Auth = require('../auth/auth.model')
// const Patient = require('../users/patients/patient.model')
// const Pharmatech = require('../users/pharmacy techs/pharmatech.model')
// const Pharmacist = require('../users/pharmacist/pharmacist.model')
// const Physician = require('../users/physicians/physician.model')
// const Clinic = require('../users/clinics/clinic.model')
// const Report = require('../reports/report.model')

// const loginData = require('../../data/login.json');
// const patientData = require('../../data/patients.json');
// const pharmatechData = require('../../data/pharmatech.json');
// const pharmacistData = require('../../data/pharmacist.json');
// const physicianData = require('../../data/physician.json');
// const clinicData = require('../../data/clinic.json');
// const reportData = require('../../data/reports.json');

//Seed Conditions
router.post('/conditions', async (req, res) => {
    try {
        await Condition.insertMany(conditionData)

        res.send({ message: 'Conditions seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
});

//Seed Drugs
router.post('/drugs', async (req, res) => {
    try {
        await Drug.insertMany(drugsData)

        res.send({ message: 'Drugs seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
});

//Seed Surgery
router.post('/surgery', async (req, res) => {
    try {
        await Surgery.insertMany(surgeryData)

        res.send({ message: 'Surgery seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
});

//Seed Therapy
router.post('/therapy', async (req, res) => {
    try {
        await Therapy.insertMany(therapyData)

        res.send({ message: 'Therapy seeded successfully !' })
    } catch (error) {
        res.status(500).send({ message: error.message })
    }
});

//Interation data
router.post('/interaction', async (req, res) => {
    try {
        await Interaction.insertMany(interactionData);

        res.send({ message: 'Interaction seeded successfully !' })

    } catch (error) {
        res.status(500).send({ message: error.message })
    }
});

// //Login Data
// router.post('/auth_data', async (req, res) => {
//     try {
//         await Auth.insertMany(loginData);

//         handleSuccess(res, 'Data seeded', 200);
//     } catch (error) {
//         handleError(res, error.message);
//     }
// });

// //Patient Data
// router.post('/patient', async (req, res) => {
//     try {
//         await Patient.insertMany(patientData);
//         handleSuccess(res, 'Data seeded', 200);
//     } catch (error) {
//         handleError(res, error.message);
//     }
// });

// //Pharmatech Data
// router.post('/pharmatech', async (req, res) => {
//     try {
//         await Pharmatech.insertMany(pharmatechData);
//         handleSuccess(res, 'Data seeded', 200);
//     } catch (error) {
//         handleError(res, error.message);
//     }
// });

// //Pharmacist Data
// router.post('/pharmacist', async (req, res) => {
//     try {
//         await Pharmacist.insertMany(pharmacistData);
//         handleSuccess(res, 'Data seeded', 200);
//     } catch (error) {
//         handleError(res, error.message);
//     }
// });

// //Physician Data
// router.post('/physician', async (req, res) => {
//     try {
//         await Physician.insertMany(physicianData);
//         handleSuccess(res, 'Data seeded', 200);
//     } catch (error) {
//         handleError(res, error.message);
//     }
// });

// //Clinic Data
// router.post('/clinic', async (req, res) => {
//     try {
//         await Clinic.insertMany(clinicData);
//         handleSuccess(res, 'Data seeded', 200);
//     } catch (error) {
//         handleError(res, error.message);
//     }
// });

// //Report Data
// router.post('/report', async (req, res) => {
//     try {
//         await Report.insertMany(reportData);
//         handleSuccess(res, 'Data seeded', 200);
//     } catch (error) {
//         handleError(res, error.message);
//     }
// });

module.exports.seedRouter = router