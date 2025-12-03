const fs=require('fs')
const filename='second.txt'

fs.writeFile(filename,'hello ','utf-8',(err)=>{
    if (err){
        console.error(err);
    }
    console.log('write the file')
    fs.readFile(filename,'utf-8',(err)=>{
        if (err){
            console.error(err);
        }
        console.log('read the file')
    });
});