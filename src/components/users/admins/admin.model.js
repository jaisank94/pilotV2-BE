const { Schema, model } = require('mongoose');

const adminSchema = Schema({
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
    group: {
        type: Number,
        default: 7
    },
    phone: { type: Number },
    reset_passwordToken: { type: String },
    reset_passwordExpiry: { type: Date },
    user_id: {
        type: Schema.Types.ObjectId,
        ref: 'Auth'
    },
}, { timestamps: true });

const Admin = model('Admin', adminSchema);

module.exports = Admin;