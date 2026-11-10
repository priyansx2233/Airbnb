const mongoose = require('mongoose');

const favouriteSchema = new mongoose.Schema({
    homeId: { type: mongoose.Schema.Types.ObjectId,ref:'Home', required: true, unique: true }
});

const FavouriteModel = mongoose.model('Favourite', favouriteSchema);

module.exports = class Favourite {

    static addToFavourite(homeId, callback) {
        FavouriteModel.findOne({ homeId })
            .then(existing => {
                if (existing) {
                    return callback('Home is already marked Favourite');
                }
                return new FavouriteModel({ homeId }).save()
                    .then(() => callback(null))
                    .catch(err => callback(err));
            })
            .catch(err => callback(err));
    }

    static deleteFromFavourite(homeId, callback) {
        FavouriteModel.deleteOne({ homeId })
            .then(() => callback(null))
            .catch(err => callback(err));
    }

    static getFavourite(callback) {
        FavouriteModel.find().lean()
            .then(docs => callback(docs.map(d => d.homeId)))
            .catch(() => callback([]));
    }
};