const { Schema, model } = require('mongoose');
const { commonUserSchema } = require('../shared/user.model');

const physicianSchema = new Schema({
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

const Physician = model('Physician', physicianSchema);

module.exports = Physician;