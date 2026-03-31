const RegisteredHomes = require('../models/registerHome').RegisteredHomes;
const Home = require('../models/registerHome');
const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/psthUtils');
const Favorite = require('../models/FavoriuteModel');


exports.showBookings = (req, res) => {
    res.render('store/bookings', { title: 'My Bookings', currPage: 'bookings' });
}  

exports.getFavoriteList = (req, res) => {
    res.render('store/favorites', {RegisteredHomes: RegisteredHomes, title: 'My Favorites', currPage: 'favorites' });
}

exports.getIndex = (req, res) => {
    res.render('store/home', {RegisteredHomes: RegisteredHomes, title: 'AirBnb Home', currPage: 'home' });
}

exports.homeList = (req, res) => {
     const RegisteredHomes = Home.fetchAll().then(([RegisteredHomes]) => {
            console.log(RegisteredHomes);
            res.render('store/home-list', {RegisteredHomes: RegisteredHomes, title: 'List of Homes', currPage: 'home-list'});
        }
     )};

exports.homeDetails = (req, res) => {
  const homeid = req.params.homeId;

  Home.findById(homeid).then(([rows]) => { // 'rows' is the array of results
    const home = rows[0]; // Get the first (and only) matching home object

    if (!home) {
      // Handle case where ID doesn't exist in DB
      return res.status(404).send("Home not found");
    }

    console.log("home details for id:", homeid, home);
    
    res.render('store/home-detail', { 
      home: home, 
      title: home.name, 
      currPage: 'home-details' 
    });
  }).catch(err => {
    console.error(err);
    res.status(500).send("Internal Server Error");
  });
}


exports.getFavoriteList = (req, res) =>{
    Favorite.getFavorites().then(([homes]) => {
        console.log("Favorite homes:", homes);
        res.render('store/favorites', { homes: homes, title: 'Favorites', currPage: 'favorites' });
    }
    ).catch(err => {    
        console.error('Error fetching favorites:', err);
         res.status(500).send("Internal Server Error");
     });
} 

exports.postaddToFavorites = (req, res) =>{
    const id = req.body.homeId;
    console.log("Adding to favorites, homeId:", id);
    Favorite.addToFavorites(id).then(() => {
        console.log("Successfully added to favorites:", id);
        res.redirect('/store/favorites');
    }).catch(err => {
        console.error("Error adding to favorites:", err);
        res.status(500).send("Internal Server Error");
    });
    
}

exports.removeFavorite = (req, res) =>{

    const id = req.params.homeId;
    console.log("Removing from favorites, homeId:", id);
    Favorite.removeFromFavorites(id).then(() => {
        console.log("Successfully removed from favorites:", id);
        res.redirect('/store/favorites');
    }).catch(err => {
        console.error("Error removing from favorites:", err);
        res.status(500).send("Internal Server Error");
    }); 
}



