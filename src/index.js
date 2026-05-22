const {userRoute} = require('./routes/index')
const express = require('express');
const dotenv = require('dotenv');
const {serverConfig,loggerConfig} = require('./config')
dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/v1/users', userRoute);
const PORT = serverConfig.PORT || 3000;



app.listen(serverConfig.PORT, ()=>{
    loggerConfig.info("server is running on port " + serverConfig.PORT);
})