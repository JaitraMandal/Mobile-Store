const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
 cartItemId: mongoose.SchemaTypes.ObjectId,
 quantity: Number, 
});

const CartItem = mongoose.model('CartItem', CartItemSchema);

module.exports = CartItem;