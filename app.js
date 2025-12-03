const express = require('express');
const {createServer} = require('http');
const path=require('path');
const app=express();
const server=createServer(app);
app.get('/',(req,res)=>{
    res.send('<h1>hello world</h1>')
    // res.sendFile(path.join(__dirname,'index.html'));
})
server.listen(3000,()=>{
    console.log('server is running on port 3000')
})