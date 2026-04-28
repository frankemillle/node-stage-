const express = require('express');
const app = express();
app.use(express.json());
const con = require('./db');

const bcrypt= require('bcrypt');



app.get('/', (req,res) => {
    res.send("hello world");
})
app.post('/users',async (req,res)=>{
    const {username, password}= req.body
    const sql="INSERT INTO users (username, password) values(?, ?)"

    const base = 10;
    const passwordhash=await  bcrypt.hashSync(password,base)
    con.query(sql,(err)=>{
        if(err){
            return err;
        }
    })
})   
//adding patient
con.connect((err)=>{
    if(err) throw err;
    console.log("connected to  database");
    app.listen(3002, () => {
console.log("sever is running on port 3002");
})
})




