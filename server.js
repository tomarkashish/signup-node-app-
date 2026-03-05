const express= require("express");
const bodyParser=require("body-parser");
const path=require("path");

const app=express();
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));
app.post("/signup", (req,res)=>{
const { name, email, password}= req.body;
console.log("User Signup data");
console.log(name, email, password);
res.json({
message: "Signup Successful",
user: { name, email }
});
});
app.listen(3000, ()=>{
console.log("Server is running");
});
