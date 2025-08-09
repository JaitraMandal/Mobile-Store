const express = require('express');
const hostController = require('../controllers/hostController');

const router = express.Router();

router.get("/GetAllPhones", hostController.GetAllPhones);

router.post("/AddPhone/", hostController.AddPhone);

router.post("/EditPhone/", hostController.EditPhone);

router.post("/DeletePhone/", hostController.DeletePhone);

module.exports = router;