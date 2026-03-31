const mysql = require('mysql2');

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Shubham098&",
  database: "airbnb"
});

module.exports = pool.promise();