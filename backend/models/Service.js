const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    detailedDescription: { type: String, required: true },
    basePrice: { type: Number, required: true },
    image: { type: String, required: true },
    features: [{ type: String }],
    isPopular: { type: Boolean, default: false }
}, {
    timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
