//CORE MODULE
const path = require('path');

//EXTERNAL MODULE
const express = require('express');

//LOCAL MODULES
const hostRouter = require('./routes/hostRouter.js')
const userRouter = require('./routes/userRouter.js')
const rootDir    = require('./utils/pathUtil.js')


const app = express();
app.use(express.urlencoded());

//MIDDLEWARES

app.use(userRouter);
app.use(hostRouter);

app.use((req,res,next)=>{
    res.status(404).sendFile(path.join(rootDir,'views','404.html'));
})

const PORT = 4200;
app.listen(PORT,()=>{
    console.log(`app is live at http://localhost:${PORT}`);
});