const mongoose = require('mongoose')

const conditionSchema = new mongoose.Schema({
    condition: { type: String }
})

const Condition = mongoose.model('Condition', conditionSchema)

module.exports = Condition