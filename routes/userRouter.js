//CORE MODOULES
const path = require('path')

const express = require('express');
const userRouter = express.Router();
const homesController = require('../controllers/homes');

userRouter.get('/', homesController.getHomedetails)
module.exports = userRouter;
