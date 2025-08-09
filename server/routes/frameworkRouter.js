const express = require('express');
const frameworkController = require('../controllers/frameworkController')

const router = express.Router();

router.post("/SendMail", frameworkController.SendMail);


module.exports = router;