const express = require('express');
const hostRouter = express.Router();
const homesController = require('../controllers/homes');

hostRouter.get('/host/add-home', homesController.getAddhome);
hostRouter.post('/host/add-home', homesController.postAddhome);
hostRouter.get('/host/host-home',homesController.hostHomeList);
hostRouter.get('/host/edit-home/:homeId',homesController.getEditHome)
hostRouter.post('/host/edit-home',homesController.postEditHome)
hostRouter.post('/host/delete-home/:homeId',homesController.postDeleteHome)
module.exports = { hostRouter };
