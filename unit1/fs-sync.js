const fs=require('fs')
const filename='first.txt';
fs.writeFileSync(filename,'first line /n second line /n','utf-8');
console.log('write the file')

const contant=fs.readFileSync(filename,'utf-8');
console.log('read the file ' +contant);

fs.appendFileSync(filename,'append /n','utf-8');
console.log("append the file")

const contant1=fs.readFileSync(filename,'utf-8');
console.log('read the file ' +contant1);