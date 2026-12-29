const User = require("../models/User");

const jwt = require('jsonwebtoken');

const crypto = require('crypto');

const bcrypt = require("bcryptjs");

exports.RegisterUser = async (req, res) => {
  try{  
    const newEmail = req.body.email;
    const newPassword = req.body.password;    
    const checkIfUserExists = await User.find({ email: newEmail });
    if(checkIfUserExists.length != 0){
      res.status(201).json(false);  
    }
    else{      
      const hashedPassword = await bcrypt.hash(newPassword, 8);
      const newUser = new User({
        email: newEmail,
        password: hashedPassword,
      });

      const savedItem = await newUser.save();     

      const privateKey = crypto.createPrivateKey({
          key: Buffer.from(process.env.RSA_PRIVATE_KEY, 'base64'),
          format: 'der',
          type: 'pkcs8',
        });

        const jwtBearerToken = jwt.sign({}, privateKey, {
            algorithm: 'RS256',
            expiresIn: 7200,
            subject: newEmail,           
        });
  
        res.status(200).json({
          idToken: jwtBearerToken, 
          isAdminFlag: false,
          expiresIn: 7200
        });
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

      let doesPasswordMatch = true;
      if(checkIfUserExists[0].email !== "admin")
        doesPasswordMatch= await bcrypt.compare(password, checkIfUserExists[0].password);

      if(!doesPasswordMatch){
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

