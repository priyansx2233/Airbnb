const Home = require('../models/home')
const Favourite = require('../models/favourite')

const getAddhome = (req,res,next)=>{
    res.render('host/edit-home',{editing:false});
}
const getEditHome= (req,res,next)=>{
    const editing = req.query.editing==='true';
    const homeId = req.params.homeId;
    Home.findById(homeId,home=>{
        if(!home){
            console.log(`Home Not Found`);
            return res.redirect('/host/host-home')
        }
        res.render('host/edit-home',{editing:true, home:home});
    })
}
const postAddhome = (req,res,next)=>{
    const home = new Home(req.body.houseName,req.body.housePrice,req.body.houseLocation,req.body.houseRating,req.body.housePhoto);
    home.save();
    res.redirect('/host/host-home');
}
const postEditHome = (req,res,next)=>{
    const homeId = req.body.homeId;
    Home.fetchAll(homes=>{
        const idx = homes.findIndex(h=>h.id===homeId);
        if(idx===-1) return res.redirect('/host/host-home');
        homes[idx].houseName     = req.body.houseName;
        homes[idx].housePrice    = req.body.housePrice;
        homes[idx].houseLocation = req.body.houseLocation;
        homes[idx].houseRating   = req.body.houseRating;
        homes[idx].housePhoto    = req.body.housePhoto;
        const fs = require('fs');
        const path = require('path');
        const rootDir = require('../utils/pathUtil');
        const homeDataPath = path.join(rootDir,'data','homes.json');
        fs.writeFile(homeDataPath, JSON.stringify(homes), err=>{
            if(err) console.log('Error updating home:', err);
            res.redirect('/host/host-home');
        });
    });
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
    Favourite.getFavourite((favourites)=>{
        Home.fetchAll((registeredHomes)=>{
            const favouriteHome = registeredHomes.filter(home=>favourites.includes(home.id));
        res.render('store/favourite-list',{favouriteHome:favouriteHome})

        })
    })
}
const HomeList = (req,res,render)=>{
     Home.fetchAll((registeredHomes) => {
        res.render('store/home-list', { registeredHomes: registeredHomes });
    });
}
const getHomeDetails = (req,res,render)=>{
     const homeId = req.params.homeId;
     Home.findById(homeId,home=>{
        if(!home)res.redirect("/");
        else{
            console.log(home);
        res.render('store/home-detail', { home: home })
        }
     })
}
const addtoFavourites = (req,res,next)=>{
    console.log(req.body);
    Favourite.addToFavourite(req.body.id,error=>{
        if(error){
            console.log("Error While marking favourite")
        }
        res.redirect('/store/favourites')
    })
    
}
const postDeleteHome = (req,res,next)=>{
    const homeId = req.params.homeId;
    Home.fetchAll(homes=>{
        const updated = homes.filter(h=>h.id!==homeId);
        const fs = require('fs');
        const path = require('path');
        const rootDir = require('../utils/pathUtil');
        const homeDataPath = path.join(rootDir,'data','homes.json');
        fs.writeFile(homeDataPath, JSON.stringify(updated), err=>{
            if(err) return console.log('Error deleting home:', err);
            Favourite.deleteFromFavourite(homeId, err=>{
                if(err) console.log('Error removing from favourites:', err);
                res.redirect('/host/host-home');
            });
        });
    });
}

const erro404 = (req,res,next)=>{
    res.status(404).render('404');
}

exports.getAddhome = getAddhome
exports.getEditHome= getEditHome
exports.postAddhome = postAddhome
exports.postEditHome = postEditHome
exports.getHome = getHome
exports.showBooking = showBooking;
exports.showFavourites=showFavourites
exports.HomeList=HomeList;
exports.hostHomeList=hostHomeList;
exports.getHomeDetails = getHomeDetails
exports.addtoFavourites = addtoFavourites;
exports.postDeleteHome=postDeleteHome;
exports.erro404 = erro404;
