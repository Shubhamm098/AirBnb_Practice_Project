    const fs = require('fs');
    const path = require('path');
    const rootDir = require('../utils/psthUtils');  
    const RegisteredHomes = require('../models/registerHome').RegisteredHomes;
    const db = require('../utils/database');

module.exports = class Favorite {
    constructor(homeId) {
        this.homeId = homeId;
    }


static getFavorites() {
    return db.execute("SELECT * FROM homes WHERE homeid IN (SELECT homeId FROM favorites)")
  
}

static addToFavorites(homeId) {
   return db.execute("select 1 from favorites where homeId = ?", [homeId]).then(([rows]) =>{
        if(rows.length > 0){
            console.log("Home already in favorites:", homeId);
            throw new Error("Home already in favorites");
        }
        return db.execute("INSERT INTO favorites (homeId) VALUES (?)", [homeId]);
    })
 
}

static removeFromFavorites(homeId) {
    return db.execute("DELETE FROM favorites WHERE homeId = ?", [homeId])
   
}

}
    

