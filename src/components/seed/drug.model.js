const mongoose = require('mongoose')

const drugSchema = new mongoose.Schema({
    brand_name: { type: String },
    generic_name: { type: String },
    alert: { type: String }
})

const Drug = mongoose.model('Drug', drugSchema)

module.exports = Drug