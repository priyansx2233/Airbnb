const Home      = require('../models/home');

const getHome = (req, res, next) => {
    Home.fetchAll()
        .then(registeredHomes => {
            res.render('store/Home', { registeredHomes });
        })
        .catch(err => console.log(err));
};

const getAddhome = (req, res, next) => {
    res.render('host/edit-home', { editing: false, home: {} });
};

const getEditHome = (req, res, next) => {
    const homeId = req.params.homeId;
    Home.findById(homeId)
        .then(home => {
            if (!home) {
                console.log('Home Not Found');
                return res.redirect('/host/host-home');
            }
            res.render('host/edit-home', { editing: true, home });
        })
        .catch(err => console.log(err));
};

const postAddhome = (req, res, next) => {
    const home = new Home(
        req.body.houseName,
        req.body.housePrice,
        req.body.houseLocation,
        req.body.houseRating,
        req.body.housePhoto,
        req.body.description
    );
    home.save()
        .then(() => res.redirect('/host/host-home'))
        .catch(err => console.log(err));
};

const postEditHome = (req, res, next) => {
    const home = new Home(
        req.body.houseName,
        req.body.housePrice,
        req.body.houseLocation,
        req.body.houseRating,
        req.body.housePhoto,
        req.body.description,
        req.body.homeId
    );
    home.save().then(() => {
        console.log("Home saved ")
    })
};

const hostHomeList = (req, res, next) => {
    Home.fetchAll()
        .then(registeredHomes => {
            res.render('host/host-home-list', { registeredHomes });
        })
        .catch(err => console.log(err));
};

const showBooking = (req, res, next) => {
    if (!req.user || req.user.userType !== 'host') {
        return res.redirect('/');
    }
    res.render('store/bookings');
};

const showFavourites = (req, res, next) => {
    if (!req.user) {
        return res.redirect('/login');
    }
    const favouriteHomes = req.user.favouriteHomes || [];
    const favouriteIds = favouriteHomes.map(id => id.toString());
    Home.fetchAll()
        .then(registeredHomes => {
            const favouriteHome = registeredHomes.filter(home => favouriteIds.includes(home.id));
            res.render('store/favourite-list', { favouriteHome });
        })
        .catch(err => console.log(err));
};

const HomeList = (req, res, next) => {
    Home.fetchAll()
        .then(registeredHomes => {
            res.render('store/home-list', { registeredHomes });
        })
        .catch(err => console.log(err));
};

const getHomeDetails = (req, res, next) => {
    const homeId = req.params.homeId;
    Home.findById(homeId)
        .then(home => {
            if (!home) return res.redirect('/');
            res.render('store/home-detail', { home });
        })
        .catch(err => console.log(err));
};

const addtoFavourites = (req, res, next) => {
    if (!req.user) {
        return res.redirect('/login');
    }
    const homeId = req.body.id;
    const user = req.user;
    if (!user.favouriteHomes) {
        user.favouriteHomes = [];
    }
    if (user.favouriteHomes.map(id => id.toString()).includes(homeId)) {
        return res.redirect('/store/favourites');
    }
    user.favouriteHomes.push(homeId);
    user.save()
        .then(() => res.redirect('/store/favourites'))
        .catch(err => console.log(err));
};

const postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;
    Home.deleteById(homeId)
        .then(() => res.redirect('/host/host-home'))
        .catch(err => console.log(err));
};

const deleteFavourite = (req, res, next) => {
    if (!req.user) {
        return res.redirect('/login');
    }
    const homeId = req.params.homeId;
    if (!req.user.favouriteHomes) {
        req.user.favouriteHomes = [];
    }
    req.user.favouriteHomes = req.user.favouriteHomes.filter(id => id.toString() !== homeId);
    req.user.save()
        .then(() => res.redirect('/store/favourites'))
        .catch(err => console.log(err));
};

const erro404 = (req, res, next) => {
    res.status(404).render('404');
};

exports.getAddhome       = getAddhome;
exports.getEditHome      = getEditHome;
exports.postAddhome      = postAddhome;
exports.postEditHome     = postEditHome;
exports.getHome          = getHome;
exports.showBooking      = showBooking;
exports.showFavourites   = showFavourites;
exports.HomeList         = HomeList;
exports.hostHomeList     = hostHomeList;
exports.getHomeDetails   = getHomeDetails;
exports.addtoFavourites  = addtoFavourites;
exports.deleteFavourite  = deleteFavourite;
exports.postDeleteHome   = postDeleteHome;
exports.erro404          = erro404;
