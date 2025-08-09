const Phone  = require('../models/Phone');

exports.GetAllPhones = async (req, res) => {
  try{   
    const allPhones = await Phone.find();    
    res.json(allPhones);
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

exports.GetPhonesByBrand = async (req, res) => {
  try{
    const allPhonesByBrand = await Phone.find({ brandname: req.params.brandname });
    if(!allPhonesByBrand)
      return res.status(404).json( { message: '404 Not found!'})
    res.json(allPhonesByBrand);
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

exports.GetStockById = async (req, res) => {
  try{
    const phone = await Phone.findById(req.query.id);
    if(!phone)
      return res.status(404).json( { message: '404 Not found!'})
    res.status(201).json(phone.inStock);
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

exports.SetStockById = async (req, res) => {
  try{
    const phone = await Phone.findById(req.query.id);
    const quantity = req.body.quantity;

    if(!phone || !quantity)
      return res.status(404).json( { message: '404 Not found!'})
    phone.inStock = quantity;
    const savedItem = await phone.save();
    res.status(201).json(savedItem);    
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};