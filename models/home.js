const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');
const homeDataPath = path.join(rootDir,'data','homes.json');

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
        this.id = Math.random().toString();
        Home.fetchAll(registeredHomes=>{
            registeredHomes.push(this);
        fs.writeFile(homeDataPath,JSON.stringify(registeredHomes),(err)=>{
            console.log("File concluded",err);
        });
        })
    }
    static fetchAll(callback){
        fs.readFile(homeDataPath,(err,data)=>{
            if(!err && data.length > 0){
             callback(JSON.parse(data));
            }
            else{
                callback ([]);
            }
        })
    }
    static deleteById(homeId,callback){
        this.fetchAll(homes=>{
            homes = homes.filter(home=>home.id!==this.id);
        })
    }
    static findById(homeId,callback){
        this.fetchAll(homes=>{
            const homeFound = homes.find((home)=>home.id===homeId);
            
            callback(homeFound);
        })
    }
}