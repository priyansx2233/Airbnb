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
    }
    static fetchAll(){
        return registeredHomes;
    }
}