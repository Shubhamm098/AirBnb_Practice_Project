const express = require('express');
const path = require('path');
const rootDir = require('../utils/psthUtils');
const storeController = require('../controllers/store');
const storeRouter = express.Router();




storeRouter.get('/bookings', storeController.showBookings);

storeRouter.get('/favorites', storeController.getFavoriteList);

storeRouter.get('/home', storeController.getIndex);

storeRouter.get('/home-list', storeController.homeList);

storeRouter.get('/homes/:homeId', storeController.homeDetails);


storeRouter.get('/favorites', storeController.getFavoriteList);
storeRouter.post('/favorites', storeController.postaddToFavorites);
storeRouter.post('/remove-fav/:homeId', storeController.removeFavorite);










   

module.exports = storeRouter;       

