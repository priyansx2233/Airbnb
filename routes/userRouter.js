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
userRouter.post('/store/favourites',homesController.addtoFavourites);
userRouter.post('/favourites/delete/:homeId', homesController.deleteFavourite);
module.exports = userRouter;
