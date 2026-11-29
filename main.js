const fs =require("node:fs/promises");
const path =require("node:path");
const http =require("node:http");
const SourcePath=path.resolve('users.json');
const PORT=3000;
async function ReadUsers() {
    const data = await fs.readFile(SourcePath, "utf8");
    return JSON.parse(data);
}
async function WriteUsers(users) {
    await fs.writeFile(SourcePath, JSON.stringify(users)).catch((err)=>{console.log({err})});
}
const server=http.createServer((req,res)=>{
const {url,method}=req;
console.log({url,method})
if(url==='/user' && method==='POST'){
    let body="";
  req.on("data",(chunk)=>{
  body+=chunk;
  })
  req.on("end",async ()=>{
    const Users=await ReadUsers();
    const {name,age,email}=JSON.parse(body);
    const userExsist=Users.find((user)=>user.email===email);
    if(userExsist){
    res.writeHead(409,{"content-type":"application/json"});
    res.write(JSON.stringify({message:"Email already exists"}));
    return res.end();
    }
     const id = Users.length ? Users[Users.length - 1].id+1 : 1;
    const user={id,name,age,email}
    Users.push(user);
    console.log({Users});
    WriteUsers(Users);
     res.writeHead(201,{"content-type":"application/json"});
     res.write(JSON.stringify({message:"User added successfully"}));
     res.end();
  });
}else if(url.startsWith('/user/') && method==='PATCH'){
    let body="";
    req.on("data",(chunk)=>{
        body+=chunk;
    })
    req.on("end",async ()=>{
        const id = url.split("/")[2];
        const Users=await ReadUsers();
        const userExsist = Users.find((user) => user.id == id);
        if(!userExsist){
    res.writeHead(404,{"content-type":"application/json"});
    res.write(JSON.stringify({message:"User ID not found"}));
    return res.end();
    }
      const updatedData = JSON.parse(body);

      if (updatedData.name !== undefined) userExsist.name = updatedData.name;
      if (updatedData.age !== undefined) userExsist.age = updatedData.age;
      if (updatedData.email !== undefined) userExsist.email = updatedData.email;
      console.log({Users});
     WriteUsers(Users);
     res.writeHead(201,{"content-type":"application/json"});
     res.write(JSON.stringify({message:"User age updated successfully"}));
     res.end();
  });
}else if(url.startsWith('/user/') && method==='DELTE'){
    let body="";
    req.on("data",(chunk)=>{
        body+=chunk;
    })
    req.on("end",async ()=>{
        const id = url.split("/")[2];
        const Users=await ReadUsers();
        const userExsist = Users.find((user) => user.id == id);
        if(!userExsist){
    res.writeHead(404,{"content-type":"application/json"});
    res.write(JSON.stringify({message:"User ID not found"}));
    return res.end();
    }
      console.log({Users});
     WriteUsers(Users);
     res.writeHead(201,{"content-type":"application/json"});
     res.write(JSON.stringify({message:"User deleted  successfully"}));
     res.end();
  });
}else if (url === "/user" && method === "GET") {
   const read= ReadUsers()
    read.then((Users) => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.write(JSON.stringify({ Users }));
        res.end();
    });
}else if (url.startsWith("/user/") && method === "GET") {
    const id = url.split("/")[2];

    const read=ReadUsers()
     read.then((Users) => {
        const userExsist = Users.find((user) => user.id == id);

        if (!userExsist) {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.write(JSON.stringify({ message: "User not found" }));
            return res.end();
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.write(JSON.stringify(userExsist));
        res.end();
    });
}
else{
res.writeHead(404,{"content-type":"application/json"});
res.write(JSON.stringify({message:"Not Found"}));
res.end();
}
});
server.listen(PORT,()=>{
    console.log(`The server is running in port ${PORT}`)
})