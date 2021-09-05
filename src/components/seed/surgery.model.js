const mongoose = require('mongoose')

const surgerySchema = new mongoose.Schema({
    name: { type: String },
})

const therapySchema = new mongoose.Schema({
    name: { type: String },
})

const Surgery = mongoose.model('Surgery', surgerySchema)
const Therapy = mongoose.model('Therapy', therapySchema)

module.exports = { Surgery, Therapy }