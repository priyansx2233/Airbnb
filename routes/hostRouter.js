const express = require('express');
const hostRouter = express.Router();
const homesController = require('../controllers/homes');

hostRouter.get('/host/add-home', homesController.getAddhome);
hostRouter.post('/host/add-home', homesController.postAddhome);

module.exports = { hostRouter };
