const express = require('express');
const dotenv = require('dotenv');
const {serverConfig,loggerConfig} = require('../src/configs')
dotenv.config();

const app = express();
const PORT = serverConfig.PORT || 3000;

app.listen(serverConfig.PORT, ()=>{
    loggerConfig.info("server is running on port " + serverConfig.PORT);
})