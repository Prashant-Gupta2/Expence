const express = require('express');

const router = express.Router();
const expenceController = require('../controllers/expenceController');

router.post('/add-expence',expenceController.addExpence);
router.get('/get-expences',expenceController.getExpences);
router.delete('/delete-expence/:id',expenceController.deleteExpence);

module.exports = router