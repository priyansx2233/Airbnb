const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/pathUtil');
const favouriteDataPath = path.join(rootDir,'data','favourite.json');

// let registeredHomes = []; //fake database

module.exports = class favourite{
   static addToFavourite(homeId,callback){
        favourite.getFavourite(favourites=>{
                
                if(favourites.includes(homeId)){
                    callback("Home is already marked Favourite");
                }
                else{
                    favourites.push(homeId);
                    fs.writeFile(favouriteDataPath,JSON.stringify(favourites),callback)
                }
            
            })
   }
   static deleteFromFavourite(homeId, callback){
        favourite.getFavourite(favourites=>{
            const updated = favourites.filter(id => id !== homeId);
            fs.writeFile(favouriteDataPath, JSON.stringify(updated), callback);
        });
   }
   static getFavourite(callback){
    fs.readFile(favouriteDataPath,(err,data)=>{
        callback(!err? JSON.parse(data):[]);
    });
   }
}