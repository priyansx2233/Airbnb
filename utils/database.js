    const mysql = require('mysql2');
    const pool = mysql.createPool({
        host:"localhost",
        user:"root",
        password:"Priyanshu@12",
        database:"Airbnb"
    })
    module.exports = pool.promise();