const User = require("../models/User");

const fs = require("fs");

const jwt = require('jsonwebtoken');

const crypto = require('crypto');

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

    if(checkIfUserExists.length == 0){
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
  
        const privateKey = crypto.createPrivateKey({
          key: Buffer.from(process.env.RSA_PRIVATE_KEY, 'base64'),
          format: 'der',
          type: 'pkcs8',
        });

        const jwtBearerToken = jwt.sign({}, privateKey, {
            algorithm: 'RS256',
            expiresIn: 7200,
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

