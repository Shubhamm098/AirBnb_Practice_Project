    const fs = require('fs');
    const path = require('path');
    const rootDir = require('../utils/psthUtils');  
    const db = require("../utils/database");
const { count } = require('console');
    

    let RegisteredHomes = JSON.parse(fs.readFileSync(path.join(rootDir, 'data', 'HomesData.json'), 'utf-8'));

    module.exports = class Home {
        constructor(name, address, contact, price, imageUrl, location, rating) {
            db.execute("SELECT MAX(homeid) AS maxId FROM homes").then(([countResult]) => {
                console.log("Max home ID from DB:", countResult);
                const maxId = countResult[0].maxId || 0; // Get maxId from DB, default to 0 if no records
                this.id = maxId + 1;
            }).catch(err => {
                console.error("Error fetching max home ID:", err);
                this.id = Date.now(); // Fallback to timestamp if DB query fails
            });
            this.name = name;
            this.address = address;
            this.contact = contact;
            this.price = price;
            this.imageUrl = imageUrl
            this.location = location;
            this.rating = rating;

        }

        saveRegisteredHome() {
    return db.execute(
        "INSERT INTO homes (homeid, name, address, contact, price, imageURL, rating, location) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", 
        [
            this.id,        // 1. homeid
            this.name,      // 2. name
            this.address,   // 3. address
            this.contact,   // 4. contact
            this.price,     // 5. price
            this.imageUrl,  // 6. imageURL (Matches your screenshot!)
            this.rating,    // 7. rating   (Matches your screenshot!)
            this.location   // 8. location (Matches your screenshot!)
        ]
    );
}

       static fetchAll() {
        return db.execute("select * from homes");
       }
   

static findById(id) {
  console.log("Searching for Home ID:", id); // Log before return
  return db.execute("SELECT * FROM homes WHERE homeid = ?", [id]);
}


    }

    module.exports.RegisteredHomes = RegisteredHomes;