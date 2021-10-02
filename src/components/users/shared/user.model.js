const { Schema } = require('mongoose');

const { group } = require('../../../config/environment');

const fileSchema = new Schema({
    name: { type: String },
    type: { type: String },
    url: { type: String }
}, { _id: false });

const commonUserSchema = {
    first_name: {
        type: String,
        trim: true,
        required: true,
        lowercase: true
    },
    last_name: {
        type: String,
        trim: true,
        lowercase: true
    },
    phone: { type: Number },
    dob: { type: Date },
    gender: { type: String },
    group: {
        type: Number,
        min: 1,
        max: group.length,
        default: 1
    },
    reset_passwordToken: { type: String },
    reset_passwordExpiry: { type: Date },
    spanish: { type: Boolean, default: false },
    insurance: { type: String },
    clinic: [{
        type: Schema.Types.ObjectId,
        ref: 'Clinic'
    }],
    practitioner: [{
        type: Schema.Types.ObjectId,
        ref: 'Practitioner'
    }],
    is_active: { type: Boolean, default: true },
    files: [fileSchema],
    user_id: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    },
    last_login: { type: Date },
    last_patient: {
        patient: {
            type: Schema.Types.ObjectId,
            ref: 'Patient',
            default: null
        },
        report: {
            type: Schema.Types.ObjectId,
            ref: 'Report',
            default: null
        }
    }
};

module.exports = { commonUserSchema, fileSchema };