const { Schema, model } = require('mongoose');
const { commonUserSchema } = require('../shared/user.model');

const pharmatechSchema = new Schema({
    ...commonUserSchema,
    patients: [{
        type: Schema.Types.ObjectId,
        ref: 'Patient'
    }],
    pharmacist: [{
        type: Schema.Types.ObjectId,
        ref: 'Pharmacist'
    }],
}, { timestamps: true });

const Pharmatech = model('PharmaTech', pharmatechSchema);

module.exports = Pharmatech;