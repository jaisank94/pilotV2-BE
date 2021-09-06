const { Schema, model } = require('mongoose');

const adminComments = {
    pharmaTech_comments: { type: String },
    pharmasist_comments: { type: String },
    physician_comments: { type: String }
}

const medicationCommonSchema = {
    indication: { type: String },
    dosage: { type: String },
    route: { type: String },
    directions: { type: String },
    prescriber: { type: String },
    ai_editable: { type: String }
}

const conditionSchema = new Schema({
    condition: { type: String },
    ...adminComments
}, { _id: false });

const alertSchema = new Schema({
    drug: { type: String },
    alert: { type: String }
}, { _id: false });

const interactionSchema = new Schema({
    interaction: { type: String },
    reaction: { type: String },
    severity: { type: String },
    precaution: { type: String },
    explanation: { type: String },
    management: { type: String },
}, { _id: false });

const timeSchema = new Schema({
    date: { type: Date },
    title: { type: String },
    status: { type: String },
    time: { type: Number },
    edit_time: { type: Number },
    description: { type: String },
    sub_date: [{
        date: { type: Date },
        title: { type: String },
        time: { type: Number },
        edit_time: { type: Number },
        description: { type: String },
    }],
    week: { type: Number, default: 4 },
    date_appointment: { type: Date },
    time_appointment: { type: String },
    duration_appointment: { type: Number },
}, { _id: false });

const reportSchema = new Schema({
    condition_data: {
        conditions: [conditionSchema],
        other_conditions: [conditionSchema],
        ...adminComments
    },
    medication_data: {
        med_history: [
            {
                drug: {
                    type: Schema.Types.ObjectId,
                    ref: 'Drug',
                },
                ...medicationCommonSchema,
                ...adminComments
            }
        ],
        other_med_history: [
            {
                drug: { type: String },
                ...medicationCommonSchema,
                ...adminComments
            }
        ],
        alerts: [alertSchema],
        discontinued_drug: { String },
        ...adminComments
    },
    otc_data: {
        otc: [
            {
                drug: { type: String },
                ...medicationCommonSchema,
                ...adminComments
            }
        ],
        discontinued_drug: { String },
        ...adminComments
    },
    allergy_reaction: {
        allergy: [{
            allergy_name: { type: String },
            reaction: { type: String },
            other_reaction: { type: String }
        }],
        vaccination: [{
            name: { type: String },
            date: { type: Date }
        }],
        no_allergy: { type: Boolean, default: false },
        ...adminComments
    },
    concern_data: {
        concern: [{ type: String }],
        additional_concern: { type: String },
        ...adminComments
    },
    interactions_data: {
        drug_interactions: [interactionSchema],
        ...adminComments
    },
    time_outputs: [timeSchema],
    pharmasist_note: { type: String },
    physician_note: { type: String },
    pharmasist_consultation: { type: Boolean, default: false },
    provider_review: { type: Boolean, default: false },
    re_access: { type: Boolean, default: false },
    review: { type: Boolean, default: false },
    review_date: { type: Date },
    submitted: { type: Boolean, default: false },
    submit_date: { type: Date },
    patient: {
        type: Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    opened_by: {
        name: { type: String },
        admin: { type: String }
    },
    opened_on: { type: Date },
    completed: {
        type: Boolean,
        default: false
    },
}, { timestamps: true });

const Report = model('Report', reportSchema);
module.exports = Report;