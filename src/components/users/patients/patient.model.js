const { Schema, model } = require("mongoose");
const Report = require("../../reports/report.model");

const Clinic = require("../clinics/clinic.model");
const Pharmacist = require("../pharmacist/pharmacist.model");
const Pharmatech = require("../pharmacy techs/pharmatech.model");
const Physician = require("../physicians/physician.model");

const { commonUserSchema } = require("../shared/user.model");

const attorneySchema = new Schema({
    name: { type: String },
    relationship: { type: String },
    other_relationship: { type: String },
    phone: { type: Number },
    email: {
        type: String,
        lowercase: true,
    },
    date_approval: { type: Date },
    initials: { type: String }
}, { _id: false });

const patientSchema = new Schema({
    ...commonUserSchema,
    weight: { type: String },
    height: { type: String },
    address: { type: String },
    email: { type: String, lowercase: true },
    address: { type: String },
    alt_email: { type: String },
    access_code: { type: String },
    prescriber: { type: String },
    edited_on: { type: Date },
    attorney: attorneySchema,
    reports: [{
        type: Schema.Types.ObjectId,
        ref: 'Report'
    }],
    practitioner: [{
        type: Schema.Types.ObjectId,
        ref: 'Practitioner'
    }],
    pharmatech: [{
        type: Schema.Types.ObjectId,
        ref: 'PharmaTech'
    }],
    pharmacist: [{
        type: Schema.Types.ObjectId,
        ref: 'Pharmacist'
    }],
    physician: [{
        type: Schema.Types.ObjectId,
        ref: 'Physician'
    }]
}, { timestamps: true });

patientSchema.pre('save', async function (next) {
    const patient = this;

    if (patient.clinic.length > 0) {
        await Clinic.updateOne(
            { _id: patient.clinic },
            { $push: { patients: patient._id } }
        )
    }
    if (patient.pharmacist.length > 0) {
        await Pharmacist.updateOne(
            { _id: patient.pharmacist },
            { $push: { patients: patient._id } }
        )
    }
    if (patient.pharmatech.length > 0) {
        await Pharmatech.updateOne(
            { _id: patient.pharmatech },
            { $push: { patients: patient._id } }
        )
    }
    if (patient.physician.length > 0) {
        await Physician.updateOne(
            { _id: patient.physician },
            { $push: { patients: patient._id } }
        )
    }

    next();
})

// patientSchema.pre('remove', async function (next) {
//     const patient = this;
//     console.log(patient);
//     for (let index = 0; index < patient.clinic.length; index++) {
//         await Clinic.findByIdAndUpdate(patient.clinic[index], { $pull: { patients: patient._id } });
//     }
//     for (let index = 0; index < patient.pharmacist.length; index++) {
//         await Pharmacist.findByIdAndUpdate(patient.pharmacist[index], { $pull: { patients: patient._id } });
//     }
//     for (let index = 0; index < patient.pharmatech.length; index++) {
//         await Pharmatech.findByIdAndUpdate(patient.pharmatech[index], { $pull: { patients: patient._id } });
//     }
//     for (let index = 0; index < patient.physician.length; index++) {
//         await Physician.findByIdAndUpdate(patient.physician[index], { $pull: { patients: patient._id } });
//     }
//     await Report.deleteMany({ patient: patient._id });
//     Pharmacist.deleteMany()
//     next();
// });

const Patient = model('Patient', patientSchema);
module.exports = Patient;