const express = require('express');
const dotenv = require('dotenv');
const {serverConfig} = require('../src/configs')
dotenv.config();

const app = express();
const PORT = serverConfig.PORT || 3000;

app.listen(serverConfig.PORT, ()=>{
    console.log("server is running on port " + serverConfig.PORT); 
})