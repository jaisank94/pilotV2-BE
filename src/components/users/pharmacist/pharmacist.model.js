const { Schema, model } = require('mongoose');

const Clinic = require('../clinics/clinic.model');
const { commonUserSchema } = require('../shared/user.model');

const pharmacistSchema = new Schema({
    ...commonUserSchema,
    // patients: [{
    //     type: Schema.Types.ObjectId,
    //     ref: 'Patient'
    // }],
    // pharmatech: [{
    //     type: Schema.Types.ObjectId,
    //     ref: 'PharmaTech'
    // }],
    // physician: [{
    //     type: Schema.Types.ObjectId,
    //     ref: 'Physician'
    // }]
}, { timestamps: true });

pharmacistSchema.pre('save', async function (next) {
    const pharmacist = this;

    if (pharmacist.clinic && pharmacist.clinic.length > 0) {
        await Clinic.updateOne(
            { _id: pharmacist.clinic },
            { $push: { pharmacist: pharmacist._id } }
        )
    }

    next();
});

const Pharmacist = model('Pharmacist', pharmacistSchema);

module.exports = Pharmacist;