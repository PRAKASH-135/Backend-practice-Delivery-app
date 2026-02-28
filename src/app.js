const express = require('express');
const cookieparser = require("cookie-parser");
const authroutes = require("./routes/authRoute")
const foodroutes = require("./routes/foodRoute")


const app = express();
app.use(cookieparser());
app.use(express.json());


app.use("/api/auth",authroutes);
app.use("/api/food",foodroutes);

app.post("/",(req,res)=>
{
    res.send("its working");
})



module.exports = app;