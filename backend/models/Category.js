const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    icon: { type: String } // For visual cues in the filter buttons
}, {
    timestamps: true
});

module.exports = mongoose.model('Category', categorySchema);
