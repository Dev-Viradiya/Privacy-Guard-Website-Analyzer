const mongoose = require('mongoose');

const scanResultSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true,
        unique: true
    },
    trackers: {
        type: [String],
        default: []
    },
    cookies: {
        count: { type: Number, default: 0 },
        thirdParty: { type: Boolean, default: false }
    },
    privacyPolicy: {
        found: { type: Boolean, default: false },
        url: { type: String, default: null }
    },
    riskScore: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    scannedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('ScanResult', scanResultSchema);
