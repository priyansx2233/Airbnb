const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
    name:        { type: String, required: true },
    price:       { type: String, required: true },
    location:    { type: String, required: true },
    rating:      { type: String, required: true },
    imageUrl:    { type: String, required: true },
    description: { type: String }
});

const HomeModel = mongoose.model('Home', homeSchema);

module.exports = class Home {
    constructor(houseName, housePrice, houseLocation, houseRating, housePhoto, description, id) {
        this.name        = houseName;
        this.price       = housePrice;
        this.location    = houseLocation;
        this.rating      = houseRating;
        this.imageUrl    = housePhoto;
        this.description = description;
        this.id          = id;
    }

    save() {
        if (this.id) {
            return HomeModel.findByIdAndUpdate(this.id, {
                name:        this.name,
                price:       this.price,
                location:    this.location,
                rating:      this.rating,
                imageUrl:    this.imageUrl,
                description: this.description
            });
        }
        const doc = new HomeModel({
            name:        this.name,
            price:       this.price,
            location:    this.location,
            rating:      this.rating,
            imageUrl:    this.imageUrl,
            description: this.description
        });
        return doc.save();
    }

    static fetchAll() {
        return HomeModel.find().lean()
            .then(homes => homes.map(h => ({ ...h, id: h._id.toString() })));
    }

    static findById(homeId) {
        return HomeModel.findById(homeId).lean()
            .then(home => home ? { ...home, id: home._id.toString() } : null);
    }

    static deleteById(homeId) {
        return HomeModel.findByIdAndDelete(homeId);
    }
};