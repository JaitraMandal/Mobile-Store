const mongoose = require('mongoose');

const phoneSchema = new mongoose.Schema({
  model: String,
  brandName: String,
  price: Number,
  ram: Number,
  storage: Number,
  camera: String,
  inStock: Number,
  imageSource: String,
  searchTags: [String],
 
});

const Phone = mongoose.model('Phone', phoneSchema);

module.exports = Phone;