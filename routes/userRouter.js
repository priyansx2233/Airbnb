//CORE MODOULES
const path = require('path')

const express = require('express');
const userRouter = express.Router();
const { registeredHomes, housePrice,houseLocation,houseRating } = require('./hostRouter');

userRouter.get('/',(req,res,next)=>{
    console.log(registeredHomes)
    res.render('home',{registeredHomes:registeredHomes,registeredPrice:housePrice,registeredLocation:houseLocation,registeredRating:houseRating});
})
module.exports = userRouter; 