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

exports.AddPhone = async (req, res) => {
  try{ 
    const newPhone = req.body.newPhone;  
    const newPhoneToInsert = new Phone(newPhone);
    await newPhoneToInsert.save();
    res.status(200).json(newPhone);
 ; }
  catch (error){
    res.status(500).json({ message: error.message});
  }

};

exports.EditPhone = async (req, res) => {
  try{   
    const id =  req.query.id;
    const updatedPhone = req.body.updatedPhone;
    const phoneToEdit = await Phone.findByIdAndUpdate(id, updatedPhone, {new: true});

    if(!phoneToEdit)
      res.status(404).json({ message: 'Phone not found!'});
    else
      res.status(200).json(phoneToEdit);
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }

};

exports.DeletePhone = async (req, res) => {
  try{   
    const id =  req.query.id;
   
    const phoneToDelete = await Phone.findByIdAndDeletee(id);

    if(!phoneToDelete)
      res.status(404).json({ message: 'Phone not found!'});
    else
      res.status(200).json(phoneToDelete);
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }

};

