const mongoose = require('mongoose')

const interactionSchema = new mongoose.Schema({
    title: { type: String },
    drug1: { type: String },
    drug2: { type: String },
    severity: { type: String },
    documentation_level: { type: String },
    onset: { type: String },
    summary: { type: String },
    effect: { type: String },
    mechanism: { type: String },
    management: { type: String },
    discussion: { type: String },
    comments: { type: String },
})

const Interaction = mongoose.model('Interaction', interactionSchema)

module.exports = Interaction