const express = require("express");
const users = require("./MOCK_DATA.json");
const fs = require("fs");


const app =express();
const port =8005;

//---middleware---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes
app.get('/api/users', (req,res)=>{
    return res.json(users);
});

app.get('/api/users/:id',(req,res)=>{
    const id = Number(req.params.id);
    const user = users.find((user)=> user.id===id);
    if(!user) return res.status(404).json({error:"user not found"});
    return res.json(user);
}
);

app.post('/api/users', (req,res)=>{
    //create new user

    console.log("Request body:", req.body);

    const newUser = {
    id: users.length + 1,
    first_name: req.body.first_name,
    last_name: req.body.last_name,
    email: req.body.email,
    gender: req.body.gender,
  };

  if(!req.body || !req.body.first_name || !req.body.last_name || !req.body.email || !req.body.gender){
    res.status(400).json({message:'All fields are required',user:newUser,})
  }
  users.push(newUser);

  //update json file
  fs.writeFileSync("./MOCK_DATA.json",JSON.stringify(users, null, 2));
  
    res.status(201).json({message:'new user added',user:newUser,});
});

app.patch('/api/users/:id', (req,res)=>{
    //update the user with id

    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);

  if (!user) {
    res.json({ message: "User not found" });
  } else {
    Object.assign(user, req.body);
    fs.writeFileSync("./MOCK_DATA.json", JSON.stringify(users, null, 2));

    res.json({
      message: "User updated successfully",
      user,
    });

     };

});

app.delete('/api/users/:id', (req,res)=>{
    //delete the user with id

    const id = Number(req.params.id);
    const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    res.json({ message: "User not found" });
  } 
  else {
    users.splice(index, 1);
    fs.writeFileSync("./MOCK_DATA.json", JSON.stringify(users, null, 2));

    res.json({ message: "User deleted successfully" });
    }

});


app.listen(port,()=> console.log('server started at port: ${port}')) ;