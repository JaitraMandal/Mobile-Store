const express = require('express');
const wishlistController = require('../controllers/wishlistController');

const router = express.Router();

router.get("/GetAllWishlistedItems", wishlistController.GetAllWishlistedItems);

router.post("/AddToWishlist", wishlistController.AddToWishlist);

router.post("/DeleteFromWishlist", wishlistController.DeleteFromWishlist);

module.exports = router;