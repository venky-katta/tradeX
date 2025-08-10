const mongoose = require('mongoose');
const { PositionsSchema } = require('../schemas/PositionsSchema');

// Use 'position' as the model name, not 'holding'
const PositionsModel = mongoose.models.position || mongoose.model('position', PositionsSchema);

module.exports = { PositionsModel };