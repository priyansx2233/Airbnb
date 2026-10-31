//CORE MODOULES
const path = require('path')

const express = require('express');
const userRouter = express.Router();
const homesController = require('../controllers/homes');

userRouter.get('/', homesController.getHomedetails)

userRouter.get('/store/bookings',homesController.showBooking)
userRouter.get('/store/favourites',homesController.showFavourites)
userRouter.get('/store/homelist',homesController.HomeList);
module.exports = userRouter;

