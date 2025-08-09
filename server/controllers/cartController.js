const mongoose  = require('mongoose');
const Phone  = require('../models/Phone');
const WishlistedItem  = require('../models/WishlistItem');
const Cart = require('../models/Cart');

exports.GetAllCartItems = async (req, res) => {
  try {    
    const allCartItems = await Cart.find();       
    let cartedPhones = [];   
    for (const item of allCartItems) {
      const cartedPhone = await Phone.findById(item.cartItemId);
      if (cartedPhone) {
        cartedPhones.push(cartedPhone);
      }
    }  
    res.json(cartedPhones);
  }
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.AddToCart = async (req, res) => {
  try{        
    let newCartItemId = new mongoose.Types.ObjectId(req.body._id);   
    let cartedItem = await Phone.findById(newCartItemId);   
    let allCartItems = await Cart.find();  
    if(!cartedItem)
      return res.status(404).json( { message: '404 Not found!'});
    else if(allCartItems.find((item) => item.cartItemId.toString() === newCartItemId.toString())){
      return res.status(404).json( { message: 'Already Carted!'});    
    }
    else{
      const newCartItem = new Cart({
        cartItemId: newCartItemId,
        quantity: 1,
      });

      const savedItem = await newCartItem.save();
      res.status(201).json(savedItem);
    }   
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

exports.DeleteFromCart = async (req, res) => {
  try{        
    let newCartItemId = new mongoose.Types.ObjectId(req.body._id);   
    let cartedItem = await Phone.findById(newCartItemId);     
    if(!cartedItem)
      return res.status(404).json( { message: '404 Not found!'});   
    else{
      await Cart.deleteOne({ cartItemId: newCartItemId }).then((deletedItem) =>{
        res.status(201).json(deletedItem);
      });
    }   
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};