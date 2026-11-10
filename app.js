//CORE MODULE
const path = require('path');

//EXTERNAL MODULE
const express = require('express');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);

//LOCAL MODULES
const User = require('./models/user');
const {hostRouter} = require('./routes/hostRouter.js')
const userRouter = require('./routes/userRouter.js')
const authRouter = require('./routes/authRouter.js')
const rootDir    = require('./utils/pathUtil.js');
const app = express();
const mongoose = require('mongoose')
require('dotenv').config();
app.use(express.urlencoded({ extended: false }));
app.set('view engine','ejs');
app.set('views','views')
app.get('/index.css',(req,res,next)=>{
    res.sendFile(path.join(rootDir,'views','index.css'));
})

const store = new MongoDBStore({
    uri:process.env.MONGO_URL,
    collection:'session'
})

//MIDDLEWARES
app.use(session({
    secret:"priyanshu",
    resave:false,
    saveUninitialized:true,
    store:store
}))

app.use((req, res, next) => {
    if (!req.session.userId) {
        res.locals.isLoggedIn = false;
        res.locals.user = null;
        req.user = null;
        return next();
    }
    User.findById(req.session.userId)
        .then(user => {
            if (!user) {
                res.locals.isLoggedIn = false;
                res.locals.user = null;
                req.user = null;
                return next();
            }
            if (!user.favouriteHomes) {
                user.favouriteHomes = [];
            }
            res.locals.isLoggedIn = true;
            res.locals.user = user;
            req.user = user;
            next();
        })
        .catch(err => {
            console.log('User session retrieval error:', err);
            res.locals.isLoggedIn = false;
            res.locals.user = null;
            req.user = null;
            next();
        });
});
app.use(userRouter);
app.use(authRouter);
app.use(hostRouter);
app.use((req, res, next) => {
    if (req.session.isLoggedIn) {
        next();
    } else {
        res.redirect('/login');
    }
});

app.use((req, res, next) => {
    res.status(404).render('404');
});

const PORT = 4200;
// mongoConnect((client)=>{
//     app.listen(PORT,()=>{
//     console.log(`app is live at http://localhost:${PORT}`);
// });
// })
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Connected to mongo db");
    app.listen(PORT,()=>{
        console.log(`Website is live @  http://localhost:${PORT}`);
    })
}).catch((err)=>{
    console.log("ERROR IS OCCURING");
});

