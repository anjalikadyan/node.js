const fs=require('fs').promises;

async function jsonfile(){
    const user={
        name:'anjali',
        id:1,
        develpment:true
    };
    const json=JSON.stringify(user,null,2);
    await fs.writeFile('second.txt',json)
    const data=await fs.readFile('second.txt','utf-8')
    const obj=JSON.parse(data)
    console.log(data)
}
jsonfile()