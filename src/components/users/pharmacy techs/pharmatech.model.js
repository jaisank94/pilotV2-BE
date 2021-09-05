const { Schema, model } = require('mongoose');

const { commonUserSchema } = require('../shared/user.model');
const Clinic = require("../clinics/clinic.model");
const Pharmacist = require("../pharmacist/pharmacist.model");
const Physician = require("../physicians/physician.model");

const pharmatechSchema = new Schema({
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

pharmatechSchema.pre('save', async function (next) {
    const pharmatech = this;

    if (pharmatech.clinic && pharmatech.clinic.length > 0) {
        await Clinic.updateOne(
            { _id: pharmatech.clinic },
            { $push: { pharmatech: pharmatech._id } }
        )
    }
    if (pharmatech.pharmacist && pharmatech.pharmacist.length > 0) {
        await Pharmacist.updateOne(
            { _id: pharmatech.pharmacist },
            { $push: { pharmatech: pharmatech._id } }
        )
    }
    if (pharmatech.physician && pharmatech.physician.length > 0) {
        await Physician.updateOne(
            { _id: pharmatech.physician },
            { $push: { pharmatech: pharmatech._id } }
        )
    }

    next();
});

const Pharmatech = model('PharmaTech', pharmatechSchema);

module.exports = Pharmatech;