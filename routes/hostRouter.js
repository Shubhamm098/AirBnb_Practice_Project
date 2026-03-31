const hostRouter = require('express').Router();
const path = require('path');
const rootDir = require('../utils/psthUtils');
const express = require('express');
const { title } = require('process');
const homesController = require('../controllers/host');
const RegisteredHomes = homesController.RegisteredHomes;


hostRouter.get('/addhome', homesController.showAddHomeForm); 

hostRouter.get('/addedhomes', homesController.showAsddedHomes);

hostRouter.post('/addhome', homesController.addhomes);

hostRouter.get('/hosthomes', homesController.showHostHomeList);

hostRouter.get('/edit-home/:homeId', homesController.getEditHomes);

hostRouter.post('/edit-home', homesController.updateHome);

hostRouter.post('/delete-home/:homeId', homesController.postDeleteHome)


hostRouter.use('/', homesController.homePage);


module.exports = hostRouter;
