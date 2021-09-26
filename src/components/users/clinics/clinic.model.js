const { Schema, model } = require('mongoose');

const clinicSchema = new Schema({
    first_name: { type: String, lowercase: true, required: true },
    logo: {
        name: { type: String },
        url: { type: String }
    },
    group: { type: Number, default: 5 },
    last_login: { type: Date },
    reset_passwordToken: { type: String },
    reset_passwordExpiry: { type: Date },
    user_id: {
        type: Schema.Types.ObjectId,
        ref: 'Auth'
    },
    is_active: { type: Boolean, default: true },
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
    // }],
    // pharmacist: [{
    //     type: Schema.Types.ObjectId,
    //     ref: 'Pharmacist'
    // }],
}, { timestamps: true });

const Clinic = model('Clinic', clinicSchema);

module.exports = Clinic;