const mongoose = require('mongoose');
const { OrdersSchema } = require('../schemas/OrdersSchema');

// Use 'order' as the model name, not 'holding'
const OrdersModel = mongoose.models.order || mongoose.model('order', OrdersSchema);

module.exports = { OrdersModel };