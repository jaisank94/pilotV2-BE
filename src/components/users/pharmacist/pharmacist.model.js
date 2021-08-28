const { Schema, model } = require('mongoose');
const { commonUserSchema } = require('../shared/user.model');

const pharmacistSchema = new Schema({
    ...commonUserSchema,
    patients: [{
        type: Schema.Types.ObjectId,
        ref: 'Patient'
    }],
    pharmatech: [{
        type: Schema.Types.ObjectId,
        ref: 'PharmaTech'
    }],
    physician: [{
        type: Schema.Types.ObjectId,
        ref: 'Physician'
    }]
}, { timestamps: true });

const Pharmacist = model('Pharmacist', pharmacistSchema);

module.exports = Pharmacist;