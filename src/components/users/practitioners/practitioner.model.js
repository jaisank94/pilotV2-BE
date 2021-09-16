const { Schema, model } = require('mongoose');

const { commonUserSchema } = require('../shared/user.model');

const practitionerSchema = Schema({
    ...commonUserSchema
}, { timestamps: true });

const Practitioner = model('Practitioner', practitionerSchema);

module.exports = Practitioner;