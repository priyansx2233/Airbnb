const path = require('path')

const express = require('express');
const rootDir = require('../utils/pathUtil');
const hostRouter = express.Router();

hostRouter.get('/host/add-home',(req,res,next)=>{
    
    res.sendFile(path.join(rootDir,'views','addHome.html'));
})

const registeredHomes = [];

hostRouter.post('/host/add-home',(req,res,next)=>{
    console.log(req.body);
    registeredHomes.push({houseName:req.body.houseName,housePrice:req.body.housePrice,houseLocation:req.body.houseLocation,houseRating:req.body.houseRating,housePhoto:req.body.housePhoto});
    res.sendFile(path.join(rootDir,'views','homeAdded.html'));
})

exports.hostRouter = hostRouter;
exports.registeredHomes=registeredHomes;
exports.housePrice = this.housePrice;
exports.houseLocation= this.houseLocation;
exports.houseRating = this.houseRating;
exports.housePhoto = this.housePhoto;
