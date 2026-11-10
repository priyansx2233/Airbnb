const express = require('express');
const hostRouter = express.Router();
const homesController = require('../controllers/homes');

// Host guard: only logged-in users with userType === 'host' can access host routes
const requireHost = (req, res, next) => {
    if (!req.user || req.user.userType !== 'host') {
        return res.redirect('/');
    }
    next();
};

hostRouter.use(requireHost);

hostRouter.get('/host/add-home', homesController.getAddhome);
hostRouter.post('/host/add-home', homesController.postAddhome);
hostRouter.get('/host/host-home', homesController.hostHomeList);
hostRouter.get('/host/edit-home/:homeId', homesController.getEditHome);
hostRouter.post('/host/edit-home', homesController.postEditHome);
hostRouter.post('/host/delete-home/:homeId', homesController.postDeleteHome);

module.exports = { hostRouter };
