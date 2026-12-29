const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

router.post("/LoginUser", authController.LoginUser);

router.post("/RegisterUser", authController.RegisterUser);

module.exports = router;