 const express = require('express');
const router = express.Router();
const { loginAdmin } = require('../controllers/adminloginController');


router.post('/login', loginAdmin);

module.exports = router;