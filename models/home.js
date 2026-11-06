const db = require('../utils/database');

module.exports = class Home{
    constructor(houseName,housePrice,houseLocation,houseRating,housePhoto,description,id){
        this.houseName    = houseName;
        this.housePrice   = housePrice;
        this.houseLocation= houseLocation;
        this.houseRating  = houseRating;
        this.housePhoto   = housePhoto;
        this.description  = description;
        this.id           = id;
    }

    save(){
        if(this.id){
            // UPDATE existing
            return db.execute(
                'UPDATE homes SET name=?, price=?, location=?, rating=?, imageUrl=?, description=? WHERE id=?',
                [this.houseName, this.housePrice, this.houseLocation, this.houseRating, this.housePhoto, this.description, this.id]
            );
        }
        // INSERT new
        return db.execute(
            'INSERT INTO homes(name, price, location, rating, imageUrl, description) VALUES(?,?,?,?,?,?)',
            [this.houseName, this.housePrice, this.houseLocation, this.houseRating, this.housePhoto, this.description]
        );
    }

    static fetchAll(){
        return db.execute('SELECT * FROM homes');
    }

    static findById(homeId){
        return db.execute('SELECT * FROM homes WHERE id=?', [homeId]);
    }

    static deleteById(homeId){
        return db.execute('DELETE FROM homes WHERE id=?', [homeId]);
    }
}
