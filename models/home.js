const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');
const registeredHomes = []; //fake database

module.exports = class Home{
    constructor(houseName,housePrice,houseLocation,houseRating,housePhoto){
        this.houseName = houseName;
        this.housePrice =housePrice;
        this.houseLocation = houseLocation;
        this.houseRating = houseRating;
        this.housePhoto = housePhoto;
    }
    save(){
        registeredHomes.push(this);
        const filePath = path.join(rootDir,'data','homes.json');
        fs.writeFile(filePath,JSON.stringify(registeredHomes),(err)=>{
            console.log("File concluded",err);
        });
    }
    static fetchAll(){
        return registeredHomes;
    }
}