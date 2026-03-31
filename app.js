const express = require('express');
const path = require('path');
const hostRouter = require('./routes/hostRouter'); //
const homesController = require('./controllers/host');
const errorController = require('./controllers/error');
const storeRouter = require('./routes/storeRouter');
const db = require('./utils/database');
const mongoConnect = require('./utils/database');

const app = express();

db.execute("select * from homes").then(result =>{
    console.log(result[0][0].name);
})
.catch(err => console.log("error while reading the records", err))


// ✅ Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // Set views folder

// ✅ Middleware
app.use(express.urlencoded({ extended: true })); // For parsing form data
app.use(express.json());

// ✅ Static files (for CSS, images, etc.)
// app.use(express.static(path.join(__dirname, 'public')));

// ✅ Routes
app.use('/host', hostRouter);
app.use('/store', storeRouter); // Store routes


// ✅ Home route
app.get('/', homesController.homePage); // Or pass RegisteredHomes



app.use(errorController.page404); // 404 handler
// ✅ Start server
const PORT = 6060;


app.listen(PORT, () => {
   
    console.log(`Server running on http://localhost:${PORT}`);
});