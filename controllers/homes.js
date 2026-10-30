const path = require('path');
const Home = require('../models/home')
const rootDir = require('../utils/pathUtil');
const getAddhome = (req,res,next)=>{
    res.sendFile(path.join(rootDir,'views','addHome.html'));
}

const postAddhome = (req,res,next)=>{
    console.log(req.body);
    const home = new Home(req.body.houseName,req.body.housePrice,req.body.houseLocation,req.body.houseRating,req.body.housePhoto);
    home.save();
    res.sendFile(path.join(rootDir,'views','homeAdded.html'));
}

const getHomedetails = (req,res,next)=>{
    // console.log(registeredHomes)
    const registeredHomes =  Home.fetchAll();
    res.render('home',{registeredHomes:registeredHomes});
}

const erro404 = (req,res,next)=>{
    res.status(404).sendFile(path.join(rootDir,'views','404.html'));
}

exports.getAddhome = getAddhome
exports.postAddhome = postAddhome
exports.getHomedetails = getHomedetails
exports.erro404 = erro404;

