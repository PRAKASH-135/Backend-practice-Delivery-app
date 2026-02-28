const mongoose = require("mongoose");

function connectDB()
{
   mongoose.connect(process.env.mongodb)

   .then(()=>{
      console.log("Mongodb is connected")
   })

   .catch((err)=>{
     console.log("database is not connected",err)
   })
}

module.exports = connectDB;