const mongoose = require('mongoose');

const WishlistedItemSchema = new mongoose.Schema({
 wishlistedItemId: mongoose.SchemaTypes.ObjectId,
 
});

const WishlistItem = mongoose.model('WishlistedItem', WishlistedItemSchema);

module.exports = WishlistItem;