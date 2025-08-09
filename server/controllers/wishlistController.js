const mongoose  = require('mongoose');
const Phone  = require('../models/Phone');
const WishlistedItem  = require('../models/WishlistItem');

exports.GetAllWishlistedItems = async (req, res) => {
  try {    
    const allWishlistedItems = await WishlistedItem.find();       
    let wishlistedPhones = [];   
    for (const item of allWishlistedItems) {
      const wishlistedPhone = await Phone.findById(item.wishlistedItemId);
      if (wishlistedPhone) {
        wishlistedPhones.push(wishlistedPhone);
      }
    }  
    res.json(wishlistedPhones);
  }
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.AddToWishlist = async (req, res) => {
  try{        
    let newWishlistedItemId = new mongoose.Types.ObjectId(req.body._id);   
    let wishlistedItem = await Phone.findById(newWishlistedItemId);   
    let allWishlistedItems = await WishlistedItem.find();  
    if(!wishlistedItem)
      return res.status(404).json( { message: '404 Not found!'});
    else if(allWishlistedItems.find((item) => item.wishlistedItemId.toString() === newWishlistedItemId.toString())){
      return res.status(404).json( { message: 'Already wishlisted!'});    
    }
    else{
      const newWishlistedItem = new WishlistedItem({
        wishlistedItemId: newWishlistedItemId,
      });

      const savedItem = await newWishlistedItem.save();
      res.status(201).json(savedItem);
    }   
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

exports.DeleteFromWishlist = async (req, res) => {
  try{        
    let newWishlistedItemId = new mongoose.Types.ObjectId(req.body._id);   
    let wishlistedItem = await Phone.findById(newWishlistedItemId);     
    if(!wishlistedItem)
      return res.status(404).json( { message: '404 Not found!'});   
    else{
      await WishlistedItem.deleteOne({ wishlistedItemId: newWishlistedItemId }).then((deletedItem) =>{
        res.status(201).json(deletedItem);
      });
    }   
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};