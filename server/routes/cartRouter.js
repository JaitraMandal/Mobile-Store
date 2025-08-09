const express = require('express');
const cartController = require('../controllers/cartController');

const router = express.Router();

router.get("/GetAllCartItems", cartController.GetAllCartItems);

router.post("/AddToCart", cartController.AddToCart);

router.post("/DeleteFromCart", cartController.DeleteFromCart);

module.exports = router;