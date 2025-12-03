const fs=require('fs').promises;
async function filede(){
    const data=await fs.readFile('first.txt','utf-8');
    console.log(data)
}
filede();

fs.mkdir("myfolder", { recursive: true }, () => {
    console.log("Folder created!");
});


fs.unlink("newfile.txt", () => {
    console.log("File deleted!");
});
