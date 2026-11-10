const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
    firstname:{
        type:String,
        required:[true,'First Name is required']
    },
    lastname:{
        type:String,
        required:[true,'Last Name is required']
    },
    email:{
        type:String,
        required:[true,'Email is required'],
        unique:true
    },
    password:{
        type:String,
        required:[true,'Password is required']
    },
    userType:{
        type:String,
        enum:['guest','host'],
        default:'guest'

    },
    favouriteHomes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Home', default: [] }]
})


module.exports = mongoose.model('User',userSchema);