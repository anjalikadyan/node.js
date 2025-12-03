const express=require('express');
const {createServer}=require('node:http');
const {join}=require('node:path');
const {server}=require('socket.io');
const app=express();
const server=createServer(app);
const io=server(server);
app.get('/',(req,res)=>{
    res.sendFile(join(__dirname,'index.html'));
})
io.on('connection',(socket)=>{
    console.log('a user connected');
})
io.on('disconnect',(socket)=>{
    console.log('a user disconnected');
    socket.on('disconnect',()=>{
        console.log('a user disconnected');
    })
})
server.listen(3000,()=>{
    console.log('server is running on port 3000')
})