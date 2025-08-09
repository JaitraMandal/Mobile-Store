const express = require('express');
const phoneController = require('../controllers/phoneController');

const router = express.Router();

router.get("/GetAllPhones", phoneController.GetAllPhones);

router.get("/GetPhonesByBrand/:brandName", phoneController.GetPhonesByBrand);

router.get("/GetStockById/", phoneController.GetStockById);

router.post("/SetStockById/", phoneController.SetStockById);

module.exports = router;