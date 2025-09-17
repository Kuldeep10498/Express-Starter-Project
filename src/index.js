const express = require('express');

const ServerConfig = require('./config/serverConfig');
const app = express();

const port = process.env.port;
app.listen(ServerConfig.port,() =>{
        console.log(`Server started on port ${ServerConfig.port}..`);
        
})

 
