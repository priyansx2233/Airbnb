const Home = require('../models/home')

const getAddhome = (req,res,next)=>{
    res.render('host/addHome');
}

const postAddhome = (req,res,next)=>{
    const home = new Home(req.body.houseName,req.body.housePrice,req.body.houseLocation,req.body.houseRating,req.body.housePhoto);
    home.save();
    res.render('host/homeAdded');
}

const getHome = (req,res,next)=>{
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
const getHomeDetails = (req,res,render)=>{
     const homeId = req.params.homeId;
     console.log(homeId);
     Home.findById(homeId,home=>{
        if(!home)res.redirect("/");
        else{
            console.log(home);
        res.render('store/home-detail', { home: home })
        }
     })
}
const erro404 = (req,res,next)=>{
    res.status(404).render('404');
}

exports.getAddhome = getAddhome
exports.postAddhome = postAddhome
exports.getHome = getHome
exports.showBooking = showBooking;
exports.showFavourites=showFavourites
exports.HomeList=HomeList;
exports.hostHomeList=hostHomeList;
exports.getHomeDetails = getHomeDetails
exports.erro404 = erro404;
