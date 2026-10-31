const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');
// let registeredHomes = []; //fake database

module.exports = class Home{
    constructor(houseName,housePrice,houseLocation,houseRating,housePhoto){
        this.houseName = houseName;
        this.housePrice =housePrice;
        this.houseLocation = houseLocation;
        this.houseRating = houseRating;
        this.housePhoto = housePhoto;
    }
    save(){
        Home.fetchAll(registeredHomes=>{
            registeredHomes.push(this);
        const filePath = path.join(rootDir,'data','homes.json');
        fs.writeFile(filePath,JSON.stringify(registeredHomes),(err)=>{
            console.log("File concluded",err);
        });
        })
    }
    static fetchAll(callback){
        const filePath = path.join(rootDir,'data','homes.json');
        fs.readFile(filePath,(err,data)=>{
            if(!err && data.length > 0){
             callback(JSON.parse(data));
            }
            else{
                callback ([]);
            }
        })
    }
}