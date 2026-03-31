let RegisteredHomes = require('../models/registerHome').RegisteredHomes;
const Home = require('../models/registerHome');
const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/psthUtils');
const db = require('../utils/database');
const Favorite = require('../models/FavoriuteModel');

 exports.showAddHomeForm = (req, res)=>{
    console.log('welcome to add home page', req.url);
    res.render('host/edit-home', { title: 'Add Home', currPage: 'addhome', editing:false });
}


 exports.showAsddedHomes = (req, res)=>{
    console.log('welcome to added homes page', req.url);  
    const RegisteredHomes = Home.fetchAll().then(([homes]) =>{
        res.render('host/homeAdded', {RegisteredHomes: homes, title: 'Added Homes', currPage: 'addedhomes'});
    })
};


exports.updateHome = (req, res) => {
    console.log('welcome to update home page', req.url);
    console.log('Request body:', req.body); // Log the incoming request body to check for data
    let { name, address, contact, price, location, rating, imageUrl , homeId} = req.body;
    id = req.body.id;
     // Get homeId from URL params if not in body
    console.log('Updating home with ID:', id);
    db.execute(
        "UPDATE homes SET name = ?, address = ?, contact = ?, price = ?, location = ?, rating = ?, imageURL = ? WHERE homeid = ?", 
        [name, address, contact, price, location, rating, imageUrl, id]
    )
    .then(() => {
        console.log('Home updated successfully!');
        res.redirect('/host/hosthomes');
    })
    .catch(err => {
        console.error('Error updating home:', err);
        res.status(500).redirect('/host/hosthomes');
    });
}   

exports.postDeleteHome = (req, res) => {
    const homeId = req.params.homeId;
    console.log('Deleting home with ID:', homeId);
    db.execute("DELETE FROM homes WHERE homeid = ?", [homeId])
        .then(() => {   
            console.log('Home deleted successfully!');
            res.redirect('/host/hosthomes');
        })
        .catch(err => {
            console.error('Error deleting home:', err);
            res.status(500).redirect('/host/hosthomes');
        });
}

// edit Homes Controller 
exports.getEditHomes = (req, res) =>{
    const homeId = req.params.homeId;
    const editing = req.query.editing === 'true';
    console.log(homeId, editing);

   Home.findById(homeId).then(([home]) =>{
           home = home[0];
           if(!home){
            console.log('home not found for id:', homeId);
            return res.status(404).redirect('/host/hosthomes');
           }
           return res.render('host/edit-home', { title: 'Edit Your Home', currPage: 'host-home-list' , editing:editing, home:home});
   })
}


exports.showHostHomeList = (req, res) => {
    console.log('welcome to host homes list page', req.url);  
    
    Home.fetchAll().then(([homes]) =>{
        res.render('host/host-home-list', {
            RegisteredHomes: homes || [],
            title: 'Host Homes List', 
            currPage: 'host-home-list'
        });
    })

};



exports.homePage = (req, res) =>{
    Home.fetchAll().then(([RegisteredHomes]) => {
        console.log(RegisteredHomes);
        res.render('store/home', {RegisteredHomes: RegisteredHomes, title: 'AirBnb Home', currPage: 'home' });
    }   ).catch(err => {
        console.error('Error fetching homes:', err);
        res.status(500).render('store/home', {RegisteredHomes: [], title: 'AirBnb Home', currPage: 'home' });
    });
}


exports.addhomes = (req, res) =>{
    console.log('welcome to add home page', req.url);
    console.log(req.body);
   const home = {
    id : RegisteredHomes.length > 0 ? Math.max(...RegisteredHomes.map(home => home.id)) + 1 : 1,
    name: req.body.name,
    address: req.body.address,
    contact: req.body.contact,
    price: req.body.price,
    imageUrl: req.body.imageUrl,
    location: req.body.location,
    rating: req.body.rating
   }
   const newHome = new Home(home.name, home.address, home.contact, home.price, home.imageUrl, home.location, home.rating);
    RegisteredHomes.push(newHome);
   newHome.saveRegisteredHome();
    // console.log(`Received home details: Name: ${name}, Address: ${address}, Contact: ${contact}`);
    res.redirect('/host/hosthomes');
}  







