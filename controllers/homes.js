const Home = require('../models/home')

const getAddhome = (req,res,next)=>{
    res.render('host/addHome');
}

const postAddhome = (req,res,next)=>{
    const home = new Home(req.body.houseName,req.body.housePrice,req.body.houseLocation,req.body.houseRating,req.body.housePhoto);
    home.save();
    res.render('host/homeAdded');
}

const getHomedetails = (req,res,next)=>{
    // console.log(registeredHomes)
    const registeredHomes =  Home.fetchAll((registeredHomes)=>{
         res.render('store/Home',{registeredHomes:registeredHomes});
    });
}

const hostHomeList = (req, res, next) => {
    Home.fetchAll((registeredHomes) => {
        res.render('host/host-home-list', { registeredHomes: registeredHomes });
    });
};
const showBooking = (req,res,render)=>{
    res.render('store/bookings')
}
const showFavourites = (req,res,render)=>{
    res.render('store/favourite-list')
}
const HomeList = (req,res,render)=>{
     Home.fetchAll((registeredHomes) => {
        res.render('store/home-list', { registeredHomes: registeredHomes });
    });
}
const erro404 = (req,res,next)=>{
    res.status(404).render('404');
}

exports.getAddhome = getAddhome
exports.postAddhome = postAddhome
exports.getHomedetails = getHomedetails
exports.showBooking = showBooking;
exports.showFavourites=showFavourites
exports.HomeList=HomeList;
exports.hostHomeList=hostHomeList;
exports.erro404 = erro404;
