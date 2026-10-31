//CORE MODOULES
const path = require('path')

const express = require('express');
const userRouter = express.Router();
const homesController = require('../controllers/homes');

userRouter.get('/', homesController.getHome)
userRouter.get('/store/bookings',homesController.showBooking)
userRouter.get('/store/favourites',homesController.showFavourites)
userRouter.get('/store/homelist',homesController.HomeList);
userRouter.get('/homes/:homeId',homesController.getHomeDetails);
module.exports = userRouter;
