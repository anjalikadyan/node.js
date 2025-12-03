const fs=require('fs')
const file=fs.createReadStream("first.txt",'utf-8')
console.log(file)
const file1=fs.createWriteStream("first.txt")
file1.write('najli kadyan');
file1.write('najli kadyan');
file1.write('najli kadyan');
file1.write('najli kadyan');
file1.end();

const file3=fs.createReadStream("first.txt",'utf-8').pipe(fs.createWriteStream("second.txt"))
console.log(file3)