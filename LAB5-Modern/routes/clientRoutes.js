const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');

// Home
router.get('/', clientController.getHome);

// Clients list
router.get('/clients', clientController.getClients);

// Client details
router.get('/clients/:id', clientController.getClientDetails);

module.exports = router;