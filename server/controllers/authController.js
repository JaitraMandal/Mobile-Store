const User = require("../models/User");

const fs = require("fs");

const jwt = require('jsonwebtoken');

const RSA_PRIVATE_KEY = fs.readFileSync(`C:/Users/jaitr/OneDrive/Desktop/Mobile Store/server/private.key`);

exports.GetLogin = async (req, res) => {
  try{   
    const allPhones = await Phone.find();    
    res.json(allPhones);
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

exports.RegisterUser = async (req, res) => {
  try{  
    const newEmail = req.body.email;
    const newPassword = req.body.password;
    const checkIfUserExists = await User.find({ email: newEmail });
    if(checkIfUserExists.length != 0){
      res.status(201).json(false);  
    }
    else{
      const newUser = new User({
        email: newEmail,
        password: newPassword,
      });

      const savedItem = await newUser.save();
      res.status(201).json(true);
    }
      
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};


exports.LoginUser = async (req, res) => {
  try{     
    const email = req.body.email;
    const password = req.body.password;
        
    const checkIfUserExists = await User.find({ email: email });

    if(checkIfUserExists == null){
      res.status(201).json(false);  
    }   
    else{
      if(checkIfUserExists[0].password !== password){
        res.status(201).json(false);  
      }
      else{
        let isAdminFlag = false;
        if(checkIfUserExists[0].email === "admin" && checkIfUserExists[0].password === "admin")
          isAdminFlag = true;
  
        const jwtBearerToken = jwt.sign({}, RSA_PRIVATE_KEY, {
            algorithm: 'RS256',
            expiresIn: 120,
            subject: email,           
        });
  
        res.status(200).json({
          idToken: jwtBearerToken, 
          isAdminFlag: isAdminFlag,
          expiresIn: 7200
        });
      }
    }
  }
  catch (error){
    res.status(500).json({ message: error.message});
  }
};

