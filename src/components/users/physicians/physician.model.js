const { Schema, model } = require('mongoose');
const { commonUserSchema } = require('../shared/user.model');

const Clinic = require("../clinics/clinic.model");
const Pharmacist = require("../pharmacist/pharmacist.model");
const Pharmatech = require('../pharmacy techs/pharmatech.model');

const physicianSchema = new Schema({
    ...commonUserSchema,
    // patients: [{
    //     type: Schema.Types.ObjectId,
    //     ref: 'Patient'
    // }],
    pharmacist: [{
        type: Schema.Types.ObjectId,
        ref: 'Pharmacist'
    }],
}, { timestamps: true });

physicianSchema.pre('save', async function (next) {
    const physician = this;

    if (physician.clinic && physician.clinic.length > 0) {
        await Clinic.updateOne(
            { _id: physician.clinic },
            { $push: { physician: physician._id } }
        )
    }
    if (physician.pharmacist && physician.pharmacist.length > 0) {
        await Pharmacist.updateOne(
            { _id: physician.pharmacist },
            { $push: { physician: physician._id } }
        )
    }
    if (physician.pharmatech && physician.pharmatech.length > 0) {
        await Pharmatech.updateOne(
            { _id: physician.pharmatech },
            { $push: { physician: physician._id } }
        )
    }

    next();
});

const Physician = model('Physician', physicianSchema);

module.exports = Physician;